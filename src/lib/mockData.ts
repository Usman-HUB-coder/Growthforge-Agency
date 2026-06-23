// Mock database and data layer for GrowthForge Agency.
// Allows the app to run in fully interactive "Demo Mode" when PostgreSQL is not configured.

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'CLIENT' | 'ADMIN' | 'TEAM';
  image?: string;
}

export interface MockClient {
  id: string;
  userId: string;
  company: string;
  phone?: string;
  logo?: string;
  address?: string;
  industry?: string;
  onboardingStatus: 'PENDING' | 'COMPLETED';
}

export interface MockLead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  status: 'NEW' | 'CONTACTED' | 'PROPOSAL' | 'WON' | 'LOST';
  value: number;
  message?: string;
  notes?: string;
  source?: string;
  createdAt: string;
}

export interface MockMilestone {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  isCompleted: boolean;
  projectId: string;
}

export interface MockTask {
  id: string;
  name: string;
  description?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate?: string;
  projectId: string;
  assigneeId?: string;
}

export interface MockProject {
  id: string;
  name: string;
  description?: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED';
  progress: number;
  startDate?: string;
  endDate?: string;
  clientId: string;
  teamMembers: MockUser[];
  tasks: MockTask[];
  milestones: MockMilestone[];
}

export interface MockInvoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  dueDate: string;
  clientId: string;
  createdAt: string;
  pdfUrl?: string;
}

export interface MockPayment {
  id: string;
  invoiceId: string;
  clientId: string;
  amount: number;
  status: string;
  paymentMethod?: string;
  stripePaymentId?: string;
  createdAt: string;
}

export interface MockMessage {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  isRead: boolean;
  createdAt: string;
}

export interface MockNotification {
  id: string;
  userId: string;
  content: string;
  type: 'PROJECT' | 'INVOICE' | 'CHAT' | 'SYSTEM';
  isRead: boolean;
  createdAt: string;
}

export interface MockBlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  category: string;
  published: boolean;
  author: MockUser;
  readTime: string;
  createdAt: string;
}

// ----------------------------------------------------
// INITIAL SEED DATA
// ----------------------------------------------------

export const mockUsers: MockUser[] = [
  { id: 'usr-admin-1', name: 'Alex Forge', email: 'admin@growthforge.com', role: 'ADMIN', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
  { id: 'usr-team-1', name: 'Sarah Chen', email: 'sarah@growthforge.com', role: 'TEAM', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80' },
  { id: 'usr-team-2', name: 'Marcus Miller', email: 'marcus@growthforge.com', role: 'TEAM', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { id: 'usr-client-1', name: 'John Doe', email: 'john@acme.com', role: 'CLIENT', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
  { id: 'usr-client-2', name: 'Jane Smith', email: 'jane@apex.com', role: 'CLIENT', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
];

export const mockClients: MockClient[] = [
  { id: 'cli-acme', userId: 'usr-client-1', company: 'Acme Corp', phone: '+1 (555) 123-4567', logo: 'ACME', address: '123 Enterprise Way, Tech City', industry: 'SaaS / Tech', onboardingStatus: 'COMPLETED' },
  { id: 'cli-apex', userId: 'usr-client-2', company: 'Apex Retail', phone: '+1 (555) 987-6543', logo: 'APEX', address: '456 Commerce Blvd, New York', industry: 'E-commerce', onboardingStatus: 'PENDING' },
];

export const mockServices = [
  { id: 'srv-seo', name: 'SEO Optimization', slug: 'seo', description: 'Rank on the first page of search engines. We drive organic traffic that converts into paying customers through technical audit, link building, and content strategy.', price: 1200, category: 'SEO', features: ['In-depth SEO Audit', 'Keyword Strategy & Research', 'Technical & On-Page SEO', 'Monthly Backlink Building', 'Competitor Analysis Reports'] },
  { id: 'srv-smm', name: 'Social Media Marketing', slug: 'social-media', description: 'Build a loyal brand community. We create, schedule, analyze, and engage with content posted on social media platforms like Instagram, LinkedIn, and TikTok.', price: 950, category: 'Marketing', features: ['Social Media Audit & Plan', '15 High-Quality Posts/month', 'Professional Copywriting', 'Community Engagement & Care', 'Monthly Performance Report'] },
  { id: 'srv-ppc', name: 'PPC Advertising', slug: 'ppc', description: 'Scale instantly with Paid Ads. ROI-driven Google Ads and Meta Ads campaigns designed to target ready-to-buy audiences and maximize conversion rates.', price: 1500, category: 'Advertising', features: ['Google Search & Display Ads', 'Meta (FB/Insta) Ad Campaigns', 'Ad Creative & Copywriting', 'A/B Landing Page Testing', 'Conversion Tracking Setup'] },
  { id: 'srv-dev', name: 'Web Development', slug: 'web-development', description: 'High-performance, modern websites. Custom built Next.js & Tailwind sites optimized for speed, responsive UX, SEO architecture, and conversion paths.', price: 4500, category: 'Development', features: ['Custom UI/UX Prototypes', 'Next.js 15 & React Framework', 'Tailwind CSS Responsive Design', 'Interactive Dashboard Panels', 'CMS & Database Integration'] },
  { id: 'srv-brand', name: 'Brand Strategy & Identity', slug: 'branding', description: 'Make your business unforgettable. Logo design, brand style guidelines, messaging frameworks, and visual identity systems that position you as a market leader.', price: 2500, category: 'Branding', features: ['Brand Discovery Workshops', 'Custom Logo & Typography', 'Color Palette & Style Guide', 'Brand Messaging Framework', 'Marketing Assets Templates'] },
  { id: 'srv-content', name: 'Content Marketing', slug: 'content-marketing', description: 'Establish industry authority. Premium blog posts, whitepapers, case studies, and email newsletter content that nurture leads and educate customers.', price: 1100, category: 'Marketing', features: ['Content Calendar Calendar', '4 Long-Form Articles (1.5k+ words)', 'SEO Keyword Optimization', 'Custom Graphic Assets', 'Email Newsletter Setup'] },
];

export const mockLeads: MockLead[] = [
  { id: 'ld-1', name: 'David Miller', email: 'david@zenith.com', company: 'Zenith Tech', phone: '201-555-0144', status: 'NEW', value: 4500, message: 'We need a complete redesign of our marketing site with Next.js.', source: 'Web Form', createdAt: '2026-06-01T10:00:00.000Z' },
  { id: 'ld-2', name: 'Emma Watson', email: 'emma@spark.co', company: 'Spark E-commerce', phone: '312-555-0199', status: 'CONTACTED', value: 1500, message: 'Looking for a dedicated agency to manage Google Ads campaigns.', source: 'Google Search', createdAt: '2026-06-03T14:30:00.000Z' },
  { id: 'ld-3', name: 'Robert Vance', email: 'robert@refrigeration.com', company: 'Vance Refrigeration', phone: '570-555-0177', status: 'PROPOSAL', value: 1200, message: 'Need local SEO optimization to rank high in Scranton.', source: 'LinkedIn Referrals', createdAt: '2026-06-04T09:15:00.000Z' },
  { id: 'ld-4', name: 'Michael Scott', email: 'michael@dundermifflin.com', company: 'Dunder Mifflin', phone: '570-555-0133', status: 'WON', value: 2500, message: 'We need a branding kit and logo overhaul for a paper company.', source: 'Referral', createdAt: '2026-05-28T11:00:00.000Z' },
  { id: 'ld-5', name: 'Pam Beesly', email: 'pam@artstudio.org', company: 'Scranton Arts', phone: '570-555-0122', status: 'LOST', value: 950, message: 'Requesting budget-friendly social media marketing.', source: 'Web Form', createdAt: '2026-05-25T16:00:00.000Z' },
];

export const mockMilestones: MockMilestone[] = [
  { id: 'ms-1', title: 'SEO Discovery & Keyword Audit', description: 'Audit search logs and research key phrases.', isCompleted: true, projectId: 'prj-seo-acme' },
  { id: 'ms-2', title: 'Technical On-page Optimization', description: 'Fix metadata, H-tags, and speed optimizations.', isCompleted: true, projectId: 'prj-seo-acme' },
  { id: 'ms-3', title: 'Quality Backlink Acquisition (10+)', description: 'Niche outreach for authority backlinks.', isCompleted: false, projectId: 'prj-seo-acme' },
  { id: 'ms-4', title: 'Branding Styleboard Review', description: 'Present style concepts and typographic choices.', isCompleted: true, projectId: 'prj-web-apex' },
  { id: 'ms-5', title: 'Figma Component Mockups', description: 'App and landing page high-fidelity templates.', isCompleted: false, projectId: 'prj-web-apex' },
  { id: 'ms-6', title: 'Next.js App Core Development', description: 'Deploy core application engine and dashboards.', isCompleted: false, projectId: 'prj-web-apex' },
];

export const mockTasks: MockTask[] = [
  { id: 'tsk-1', name: 'Fix Core Web Vitals', description: 'Improve performance score above 90 on mobile.', status: 'IN_PROGRESS', priority: 'HIGH', projectId: 'prj-seo-acme', assigneeId: 'usr-team-1' },
  { id: 'tsk-2', name: 'Write 4 SEO Blog Posts', description: 'Targeting industry-specific transactional keywords.', status: 'TODO', priority: 'MEDIUM', projectId: 'prj-seo-acme', assigneeId: 'usr-team-2' },
  { id: 'tsk-3', name: 'Analyze Competitor Backlinks', description: 'Find link gaps between Acme and top 3 competitors.', status: 'DONE', priority: 'LOW', projectId: 'prj-seo-acme', assigneeId: 'usr-team-1' },
  { id: 'tsk-4', name: 'Create Landing Page Layout', description: 'Design conversion-focused sections and contact anchors.', status: 'IN_PROGRESS', priority: 'HIGH', projectId: 'prj-web-apex', assigneeId: 'usr-team-2' },
  { id: 'tsk-5', name: 'Integrate Stripe Webhook', description: 'Set up automatic subscription upgrades.', status: 'TODO', priority: 'HIGH', projectId: 'prj-web-apex', assigneeId: 'usr-team-1' },
  { id: 'tsk-6', name: 'Draft Privacy Policy Page', description: 'Standard legal documentation copy insertion.', status: 'DONE', priority: 'LOW', projectId: 'prj-web-apex', assigneeId: 'usr-team-2' },
];

export const mockProjects: MockProject[] = [
  {
    id: 'prj-seo-acme',
    name: 'SEO Dominance Campaign',
    description: 'Quarterly SEO campaign focused on raising Acme Corp search share for high-value transactional SaaS terms.',
    status: 'IN_PROGRESS',
    progress: 66,
    startDate: '2026-05-01',
    endDate: '2026-08-01',
    clientId: 'cli-acme',
    teamMembers: [mockUsers[1], mockUsers[2]],
    tasks: [],
    milestones: []
  },
  {
    id: 'prj-web-apex',
    name: 'E-commerce Next.js Storefront',
    description: 'Building a headless Shopify e-commerce platform using Next.js 15, Tailwind CSS, and Stripe integrations.',
    status: 'PLANNING',
    progress: 15,
    startDate: '2026-06-01',
    endDate: '2026-09-15',
    clientId: 'cli-apex',
    teamMembers: [mockUsers[1], mockUsers[2]],
    tasks: [],
    milestones: []
  }
];

// Map relations
mockProjects[0].tasks = mockTasks.filter(t => t.projectId === mockProjects[0].id);
mockProjects[0].milestones = mockMilestones.filter(m => m.projectId === mockProjects[0].id);
mockProjects[1].tasks = mockTasks.filter(t => t.projectId === mockProjects[1].id);
mockProjects[1].milestones = mockMilestones.filter(m => m.projectId === mockProjects[1].id);

export const mockInvoices: MockInvoice[] = [
  { id: 'inv-1', invoiceNumber: 'INV-2026-001', amount: 1200, status: 'PAID', dueDate: '2026-05-15', clientId: 'cli-acme', createdAt: '2026-05-01' },
  { id: 'inv-2', invoiceNumber: 'INV-2026-002', amount: 1200, status: 'PENDING', dueDate: '2026-06-15', clientId: 'cli-acme', createdAt: '2026-06-01' },
  { id: 'inv-3', invoiceNumber: 'INV-2026-003', amount: 4500, status: 'PENDING', dueDate: '2026-06-20', clientId: 'cli-apex', createdAt: '2026-06-01' },
  { id: 'inv-4', invoiceNumber: 'INV-2026-004', amount: 950, status: 'OVERDUE', dueDate: '2026-05-30', clientId: 'cli-apex', createdAt: '2026-05-15' },
];

export const mockPayments: MockPayment[] = [
  { id: 'pay-1', invoiceId: 'inv-1', clientId: 'cli-acme', amount: 1200, status: 'succeeded', paymentMethod: 'Card (Visa)', stripePaymentId: 'ch_stripe_123456789', createdAt: '2026-05-14T15:20:00.000Z' }
];

export const mockMessages: MockMessage[] = [
  { id: 'msg-1', content: 'Hi Alex, how is the audit of the website going? Do you have any early findings?', senderId: 'usr-client-1', receiverId: 'usr-admin-1', isRead: true, createdAt: '2026-06-06T10:15:00.000Z' },
  { id: 'msg-2', content: 'Hey John! Yes, we finished the initial scan. Your website speed is quite low on mobile due to unoptimized images. We will fix that first.', senderId: 'usr-admin-1', receiverId: 'usr-client-1', isRead: true, createdAt: '2026-06-06T10:30:00.000Z' },
  { id: 'msg-3', content: 'Sounds great. Let me know when the updates are deployed to staging.', senderId: 'usr-client-1', receiverId: 'usr-admin-1', isRead: true, createdAt: '2026-06-06T11:00:00.000Z' },
  { id: 'msg-4', content: 'Will do! Sarah is working on the code updates as we speak.', senderId: 'usr-admin-1', receiverId: 'usr-client-1', isRead: false, createdAt: '2026-06-08T09:00:00.000Z' },
];

export const mockNotifications: MockNotification[] = [
  { id: 'ntf-1', userId: 'usr-client-1', content: 'Your project "SEO Dominance Campaign" has progressed to 66%.', type: 'PROJECT', isRead: false, createdAt: '2026-06-07T12:00:00.000Z' },
  { id: 'ntf-2', userId: 'usr-client-1', content: 'Invoice INV-2026-002 for $1,200 is ready for payment.', type: 'INVOICE', isRead: false, createdAt: '2026-06-01T09:00:00.000Z' },
  { id: 'ntf-3', userId: 'usr-admin-1', content: 'New lead received: David Miller (Zenith Tech).', type: 'SYSTEM', isRead: false, createdAt: '2026-06-01T10:01:00.000Z' },
];

export const mockBlogPosts: MockBlogPost[] = [
  {
    id: 'post-1',
    title: 'The Future of SEO: AI Overviews and Semantic Search in 2026',
    slug: 'future-of-seo-ai-overviews-2026',
    excerpt: 'How search engine optimization is evolving with AI-driven summaries and how you can optimize your content for Google Generative Experience.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    category: 'SEO',
    published: true,
    author: mockUsers[0],
    readTime: '6 min read',
    createdAt: '2026-06-02T08:00:00.000Z',
    content: `
      <h2>The Shift in Search</h2>
      <p>Search engines are no longer just directories of links. With the widespread adoption of AI Overviews, search engines now read, synthesize, and present direct answers to users before they ever click on a search result.</p>
      
      <h2>What is Semantic Search?</h2>
      <p>Semantic search focuses on the intent behind a search query rather than just matching literal keywords. Search engines evaluate the structural context of sentences, the relationship between entities, and historical search data to match user intent.</p>
      
      <h2>Actionable Optimization Strategies</h2>
      <ul>
        <li><strong>Focus on Entity Authority:</strong> Ensure your brand is recognized as an authority on your core topic areas.</li>
        <li><strong>Structure content for Q&A:</strong> Write content that directly answers search queries in clear, logical formats.</li>
        <li><strong>Leverage Structured Data:</strong> Use JSON-LD schemas to tell search engines exactly what your content is about.</li>
      </ul>
    `
  },
  {
    id: 'post-2',
    title: 'How to Scale Paid Ads (PPC) Without Burning Ad Budget',
    slug: 'scale-paid-ads-no-wasted-budget',
    excerpt: 'Stop wasting budget on broad terms. Learn the exact attribution models and keyword tactics we use to scale Meta and Google Ads by 300%.',
    coverImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    category: 'Advertising',
    published: true,
    author: mockUsers[1],
    readTime: '8 min read',
    createdAt: '2026-05-28T09:30:00.000Z',
    content: `
      <h2>Why Most Ad Campaigns Fail</h2>
      <p>Most SaaS and e-commerce campaigns suffer from bid fragmentation and poorly designed conversion funnels. If your landing page isn't aligned with the ad creative, you are wasting budget.</p>
      
      <h2>attributions & Bidding Systems</h2>
      <p>Automated bidding (Smart Bidding) relies heavily on accurate data. If your conversion tracking pixel is failing to capture 20% of purchases, your Google algorithm will optimize for the wrong profile.</p>
    `
  },
  {
    id: 'post-3',
    title: 'Headless CMS vs Next.js 15 Server Components for SEO',
    slug: 'headless-cms-vs-nextjs-server-components',
    excerpt: 'Deep dive into website speed, server rendering, dynamic routing, and how React Server Components change the CMS implementation layout.',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    category: 'Development',
    published: true,
    author: mockUsers[2],
    readTime: '5 min read',
    createdAt: '2026-05-15T14:00:00.000Z',
    content: `
      <h2>Dynamic Page Speeds</h2>
      <p>Google evaluates Core Web Vitals to rank pages. Headless architectures with Next.js statically generate pages (SSG) or use Incremental Static Regeneration (ISR) to render blog and services pages in milliseconds.</p>
    `
  }
];

export const mockTestimonials = [
  { id: 'tst-1', author: 'Sarah Jenkins', role: 'VP of Growth', company: 'CloudScale', feedback: 'GrowthForge Agency helped us rank #1 for our primary SaaS keyword in less than 3 months. Our organic pipeline has grown by 340%, transforming our client acquisition.', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
  { id: 'tst-2', author: 'Markus Vance', role: 'Founder', company: 'FitFlow', feedback: 'Our Meta and Google ads campaigns were losing money. The GrowthForge team completely restructured our targeting and copy. We scaled from $10k to $50k monthly ad spend at a 4.2x ROAS.', rating: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
  { id: 'tst-3', author: 'David K.', role: 'Chief Technical Officer', company: 'Apex Logistics', feedback: 'The Next.js storefront they developed is blazing fast. Page speed scores went from 40 to 98, and our mobile conversion rates doubled. They are truly high-end developers.', rating: 5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' }
];

// ----------------------------------------------------
// STATEFUL SIMULATED DATABASE
// ----------------------------------------------------

class MockDatabase {
  users = [...mockUsers];
  clients = [...mockClients];
  services = [...mockServices];
  leads = [...mockLeads];
  projects = [...mockProjects];
  tasks = [...mockTasks];
  milestones = [...mockMilestones];
  invoices = [...mockInvoices];
  payments = [...mockPayments];
  messages = [...mockMessages];
  notifications = [...mockNotifications];
  blogPosts = [...mockBlogPosts];
  testimonials = [...mockTestimonials];

  // Helper method to keep lists linked
  syncRelations() {
    this.projects.forEach(p => {
      p.tasks = this.tasks.filter(t => t.projectId === p.id);
      p.milestones = this.milestones.filter(m => m.projectId === p.id);
    });
  }

  // --- LEADS ---
  getLeads() {
    return this.leads;
  }
  addLead(lead: Omit<MockLead, 'id' | 'createdAt'>) {
    const newLead: MockLead = {
      ...lead,
      id: `ld-${Math.floor(Math.random() * 10000)}`,
      createdAt: new Date().toISOString()
    };
    this.leads.unshift(newLead);
    
    // Auto-create notification for Admin
    this.addNotification({
      userId: 'usr-admin-1',
      content: `New lead received from ${newLead.name} (${newLead.company || 'N/A'})`,
      type: 'SYSTEM'
    });
    
    return newLead;
  }
  updateLeadStatus(id: string, status: MockLead['status']) {
    const lead = this.leads.find(l => l.id === id);
    if (lead) {
      lead.status = status;
      
      // If WON, automatically promote to Client
      if (status === 'WON') {
        const clientUserId = `usr-cli-${Math.floor(Math.random() * 1000)}`;
        const clientId = `cli-${Math.floor(Math.random() * 1000)}`;
        
        // Add User
        this.users.push({
          id: clientUserId,
          name: lead.name,
          email: lead.email,
          role: 'CLIENT',
          image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
        });
        
        // Add Client
        this.clients.push({
          id: clientId,
          userId: clientUserId,
          company: lead.company || `${lead.name}'s Org`,
          phone: lead.phone,
          onboardingStatus: 'PENDING'
        });
        
        // Add Project
        const newProjId = `prj-${Math.floor(Math.random() * 1000)}`;
        this.projects.push({
          id: newProjId,
          name: `${lead.company || lead.name} Onboarding Project`,
          description: 'Initial setup, assets collection, and campaign onboarding.',
          status: 'PLANNING',
          progress: 5,
          clientId: clientId,
          teamMembers: [this.users[1]],
          tasks: [],
          milestones: [
            { id: `ms-${Math.floor(Math.random() * 10000)}`, title: 'Kickoff Call', isCompleted: false, projectId: newProjId },
            { id: `ms-${Math.floor(Math.random() * 10000)}`, title: 'Brand Assets Shared', isCompleted: false, projectId: newProjId }
          ]
        });
        
        this.syncRelations();
      }
    }
  }

  // --- PROJECTS & TASKS ---
  getProjects(clientId?: string) {
    this.syncRelations();
    if (clientId) {
      return this.projects.filter(p => p.clientId === clientId);
    }
    return this.projects;
  }

  getProject(id: string) {
    this.syncRelations();
    return this.projects.find(p => p.id === id);
  }

  addProject(project: Omit<MockProject, 'id' | 'tasks' | 'milestones' | 'progress'>) {
    const newProj: MockProject = {
      ...project,
      id: `prj-${Math.floor(Math.random() * 10000)}`,
      progress: 0,
      tasks: [],
      milestones: []
    };
    this.projects.push(newProj);
    this.syncRelations();
    return newProj;
  }

  addTask(task: Omit<MockTask, 'id'>) {
    const newTask: MockTask = {
      ...task,
      id: `tsk-${Math.floor(Math.random() * 10000)}`
    };
    this.tasks.push(newTask);
    this.recalculateProjectProgress(newTask.projectId);
    this.syncRelations();
    return newTask;
  }

  updateTaskStatus(id: string, status: MockTask['status']) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = status;
      this.recalculateProjectProgress(task.projectId);
      this.syncRelations();
    }
  }

  recalculateProjectProgress(projectId: string) {
    const projTasks = this.tasks.filter(t => t.projectId === projectId);
    if (projTasks.length === 0) return;
    const doneTasks = projTasks.filter(t => t.status === 'DONE').length;
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      project.progress = Math.round((doneTasks / projTasks.length) * 100);
      if (project.progress === 100) {
        project.status = 'COMPLETED';
      } else if (project.progress > 0) {
        project.status = 'IN_PROGRESS';
      }
    }
  }

  // --- INVOICES & PAYMENTS ---
  getInvoices(clientId?: string) {
    if (clientId) {
      return this.invoices.filter(i => i.clientId === clientId);
    }
    return this.invoices;
  }
  
  addInvoice(invoice: Omit<MockInvoice, 'id' | 'createdAt' | 'status'>) {
    const newInv: MockInvoice = {
      ...invoice,
      id: `inv-${Math.floor(Math.random() * 10000)}`,
      status: 'PENDING',
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.invoices.unshift(newInv);
    
    // Notify client
    const client = this.clients.find(c => c.id === invoice.clientId);
    if (client) {
      this.addNotification({
        userId: client.userId,
        content: `New Invoice ${newInv.invoiceNumber} for $${newInv.amount} is ready.`,
        type: 'INVOICE'
      });
    }
    return newInv;
  }

  payInvoice(invoiceId: string) {
    const invoice = this.invoices.find(i => i.id === invoiceId);
    if (invoice) {
      invoice.status = 'PAID';
      const payment: MockPayment = {
        id: `pay-${Math.floor(Math.random() * 10000)}`,
        invoiceId,
        clientId: invoice.clientId,
        amount: invoice.amount,
        status: 'succeeded',
        paymentMethod: 'Card (Stripe checkout simulation)',
        stripePaymentId: `ch_${Math.floor(Math.random() * 1000000)}`,
        createdAt: new Date().toISOString()
      };
      this.payments.push(payment);
      
      // Notify Admin
      this.addNotification({
        userId: 'usr-admin-1',
        content: `Invoice ${invoice.invoiceNumber} has been paid ($${invoice.amount})`,
        type: 'INVOICE'
      });
      return payment;
    }
  }

  // --- MESSAGES ---
  getMessages(userId: string) {
    return this.messages.filter(m => m.senderId === userId || m.receiverId === userId);
  }

  sendMessage(senderId: string, receiverId: string, content: string) {
    const message: MockMessage = {
      id: `msg-${Math.floor(Math.random() * 10000)}`,
      content,
      senderId,
      receiverId,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    this.messages.push(message);
    
    // Auto Response Simulation if sent to Admin
    if (receiverId === 'usr-admin-1' || receiverId === 'usr-team-1') {
      setTimeout(() => {
        this.messages.push({
          id: `msg-${Math.floor(Math.random() * 10000)}`,
          content: "Thanks for your message! Our team is reviewing this and will get back to you shortly.",
          senderId: receiverId,
          receiverId: senderId,
          isRead: false,
          createdAt: new Date().toISOString()
        });
      }, 1500);
    }
    
    return message;
  }

  // --- NOTIFICATIONS ---
  getNotifications(userId: string) {
    return this.notifications.filter(n => n.userId === userId).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  addNotification(notification: Omit<MockNotification, 'id' | 'createdAt' | 'isRead'>) {
    const newNotif: MockNotification = {
      ...notification,
      id: `ntf-${Math.floor(Math.random() * 10000)}`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    this.notifications.unshift(newNotif);
    return newNotif;
  }

  markNotificationsRead(userId: string) {
    this.notifications.filter(n => n.userId === userId).forEach(n => n.isRead = true);
  }

  // --- BLOG ---
  getBlogPosts(category?: string) {
    if (category && category !== 'All') {
      return this.blogPosts.filter(p => p.category === category);
    }
    return this.blogPosts;
  }

  addBlogPost(post: Omit<MockBlogPost, 'id' | 'createdAt' | 'author'>) {
    const newPost: MockBlogPost = {
      ...post,
      id: `post-${Math.floor(Math.random() * 10000)}`,
      author: this.users[0], // admin
      createdAt: new Date().toISOString()
    };
    this.blogPosts.unshift(newPost);
    return newPost;
  }
}

declare global {
  interface Window {
    __mockDb?: MockDatabase;
  }

  var __mockDb: MockDatabase | undefined;
}

// Global state instance
let globalDb: MockDatabase;

if (typeof window !== "undefined") {
  // Client side: preserve on window to keep state active during hot-reloads
  if (!window.__mockDb) {
    window.__mockDb = new MockDatabase();
  }
  globalDb = window.__mockDb;
} else {
  // Server side
  if (!globalThis.__mockDb) {
    globalThis.__mockDb = new MockDatabase();
  }
  globalDb = globalThis.__mockDb;
}

export const mockDb = globalDb;
