import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { mockDb } from "./mockData";
import { prisma, isMockMode } from "./db";

// Extend NextAuth types to support custom fields like role
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: "ADMIN" | "CLIENT" | "TEAM";
    }
  }

  interface User {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: "ADMIN" | "CLIENT" | "TEAM";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "ADMIN" | "CLIENT" | "TEAM";
  }
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "client@acme.com" },
        password: { label: "Password", type: "password" },
        role: { label: "Requested Role (For Demo)", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email.toLowerCase();
        
        if (isMockMode) {
          // Mock mode: Allow login and auto-create if user not exists in mock database
          let mockUser = mockDb.users.find(u => u.email === email);
          
          if (!mockUser) {
            // Auto create mock user
            let role: "ADMIN" | "CLIENT" | "TEAM" = "CLIENT";
            if (email.includes("admin")) {
              role = "ADMIN";
            } else if (email.includes("team") || email.includes("sarah") || email.includes("marcus")) {
              role = "TEAM";
            } else if (credentials.role === "ADMIN" || credentials.role === "TEAM" || credentials.role === "CLIENT") {
              role = credentials.role;
            }

            mockUser = {
              id: `usr-${Math.floor(Math.random() * 10000)}`,
              name: credentials.email.split("@")[0].toUpperCase(),
              email: email,
              role: role,
              image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
            };
            mockDb.users.push(mockUser);

            // If client, create a client profile too
            if (role === "CLIENT") {
              const companyName = email.split("@")[0] + " Corp";
              mockDb.clients.push({
                id: `cli-${Math.floor(Math.random() * 10000)}`,
                userId: mockUser.id,
                company: companyName.charAt(0).toUpperCase() + companyName.slice(1),
                onboardingStatus: "PENDING"
              });
            }
          }

          return {
            id: mockUser.id,
            name: mockUser.name,
            email: mockUser.email,
            role: mockUser.role,
            image: mockUser.image
          };
        }

        // Production DB mode:
        if (!prisma) return null;
        const user = await prisma.user.findUnique({
          where: { email }
        });

        if (!user) {
          // For demo convenience, let's auto-create the user in db if it's the first time
          // and a database is active.
          let role: "ADMIN" | "CLIENT" | "TEAM" = "CLIENT";
          if (email.includes("admin")) role = "ADMIN";
          
          const newUser = await prisma.user.create({
            data: {
              email,
              name: email.split("@")[0].toUpperCase(),
              password: credentials.password, // In real prod, hash this with bcrypt/argon2
              role
            }
          });

          if (role === "CLIENT") {
            await prisma.client.create({
              data: {
                userId: newUser.id,
                company: email.split("@")[0].toUpperCase() + " Inc",
                onboardingStatus: "PENDING"
              }
            });
          }

          return {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            image: newUser.image
          };
        }

        // Simple password comparison (In production, use bcrypt.compare)
        if (user.password === credentials.password) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            image: user.image
          };
        }

        return null;
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "mock-client-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "mock-client-secret"
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as "ADMIN" | "CLIENT" | "TEAM";
      }
      return session;
    }
  },
  pages: {
    signIn: "/auth/login",
    signOut: "/",
    error: "/auth/login"
  },
  session: {
    strategy: "jwt"
  },
  secret: process.env.NEXTAUTH_SECRET || "mock-secret-key-growthforge-agency"
};
