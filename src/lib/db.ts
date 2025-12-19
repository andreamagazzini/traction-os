import { openDB, DBSchema, IDBPDatabase } from 'idb';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'founder' | 'leader';
  companyName: string;
  createdAt: number;
}

export interface LeadSearch {
  id: string;
  userId: string;
  icpOrg: string;
  icpIndividual: string;
  painPoint: string;
  existingCustomers: string;
  valueProp: string;
  leads: Lead[];
  createdAt: number;
}

export interface Lead {
  companyName: string;
  description: string;
  whyFit: string;
  personaNote: string;
  contactName: string;
  contactTitle: string;
  companyWebsite: string;
  companyDetails: string;
  linkedinUrl?: string;
}

export interface BookedCall {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: number;
}

interface TractionDB extends DBSchema {
  users: {
    key: string;
    value: User;
    indexes: { 'by-email': string };
  };
  sessions: {
    key: string;
    value: { currentUserId: string };
  };
  leadSearches: {
    key: string;
    value: LeadSearch;
    indexes: { 'by-user': string };
  };
  bookedCalls: {
    key: string;
    value: BookedCall;
  };
}

let dbPromise: Promise<IDBPDatabase<TractionDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<TractionDB>('traction-os', 1, {
      upgrade(db) {
        const userStore = db.createObjectStore('users', { keyPath: 'id' });
        userStore.createIndex('by-email', 'email');
        db.createObjectStore('sessions', { keyPath: 'currentUserId' });
        const leadStore = db.createObjectStore('leadSearches', { keyPath: 'id' });
        leadStore.createIndex('by-user', 'userId');
        db.createObjectStore('bookedCalls', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
}

// User functions
export async function createUser(user: Omit<User, 'id' | 'createdAt'>): Promise<User> {
  const db = await getDB();
  const existing = await db.getFromIndex('users', 'by-email', user.email);
  if (existing) throw new Error('User already exists');
  
  const newUser: User = {
    ...user,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  await db.put('users', newUser);
  return newUser;
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const db = await getDB();
  return db.getFromIndex('users', 'by-email', email);
}

export async function getUserById(id: string): Promise<User | undefined> {
  const db = await getDB();
  return db.get('users', id);
}

export async function updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
  const db = await getDB();
  const user = await db.get('users', id);
  if (!user) return undefined;
  const updated = { ...user, ...updates };
  await db.put('users', updated);
  return updated;
}

// Session functions
export async function setCurrentUser(userId: string): Promise<void> {
  const db = await getDB();
  await db.clear('sessions');
  await db.put('sessions', { currentUserId: userId });
}

export async function getCurrentUser(): Promise<User | null> {
  const db = await getDB();
  const sessions = await db.getAll('sessions');
  if (sessions.length === 0) return null;
  const user = await db.get('users', sessions[0].currentUserId);
  return user || null;
}

export async function logout(): Promise<void> {
  const db = await getDB();
  await db.clear('sessions');
}

// Lead Search functions
export async function createLeadSearch(data: Omit<LeadSearch, 'id' | 'createdAt'>): Promise<LeadSearch> {
  const db = await getDB();
  const search: LeadSearch = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  await db.put('leadSearches', search);
  return search;
}

export async function listLeadSearchesByUser(userId: string): Promise<LeadSearch[]> {
  const db = await getDB();
  return db.getAllFromIndex('leadSearches', 'by-user', userId);
}

export async function getLeadSearch(id: string): Promise<LeadSearch | undefined> {
  const db = await getDB();
  return db.get('leadSearches', id);
}

// Booked Calls
export async function createBookedCall(data: Omit<BookedCall, 'id' | 'createdAt'>): Promise<BookedCall> {
  const db = await getDB();
  const call: BookedCall = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  await db.put('bookedCalls', call);
  return call;
}

// Seed data
export async function seedDatabase(): Promise<void> {
  const db = await getDB();
  const existingUsers = await db.getAll('users');
  if (existingUsers.length > 0) return;

  // Create mock users
  const founderUser: User = {
    id: 'founder-1',
    name: 'Alex Founder',
    email: 'founder@example.com',
    password: 'password123',
    role: 'founder',
    companyName: 'Pipeline Labs',
    createdAt: Date.now(),
  };

  const leaderUser: User = {
    id: 'leader-1',
    name: 'Jordan Leader',
    email: 'leader@example.com',
    password: 'password123',
    role: 'leader',
    companyName: 'GlobalEdu Corp',
    createdAt: Date.now(),
  };

  await db.put('users', founderUser);
  await db.put('users', leaderUser);

  // Seed lead searches for founder
  const founderSearches: LeadSearch[] = [
    {
      id: 'search-f1',
      userId: 'founder-1',
      icpOrg: 'B2B SaaS companies, 10-50 employees, Series A, North America',
      icpIndividual: 'VP Sales, Head of Revenue, CRO',
      painPoint: 'Struggling to scale outbound without hiring more SDRs',
      existingCustomers: 'TechFlow Inc, SalesBoost, DataPipe Co',
      valueProp: 'Pipeline Labs helps early-stage B2B SaaS companies systematize their outbound motion using AI-powered workflows, reducing SDR hiring costs by 40% while increasing qualified pipeline.',
      leads: generateMockLeads('founder'),
      createdAt: Date.now() - 86400000,
    },
    {
      id: 'search-f2',
      userId: 'founder-1',
      icpOrg: 'Fintech startups, seed to Series B, US and UK',
      icpIndividual: 'Founder, CEO, Head of Growth',
      painPoint: 'No systematic approach to demand generation',
      existingCustomers: 'PayStack, LendFlow, FinanceAI',
      valueProp: 'For fintech founders struggling with inconsistent demand gen, Pipeline Labs provides an AI-driven system that turns scattered efforts into predictable pipeline growth.',
      leads: generateMockLeads('founder'),
      createdAt: Date.now() - 172800000,
    },
  ];

  // Seed lead searches for leader
  const leaderSearches: LeadSearch[] = [
    {
      id: 'search-l1',
      userId: 'leader-1',
      icpOrg: 'Enterprise education companies, 500+ employees, global',
      icpIndividual: 'Chief Learning Officer, VP L&D, Head of Innovation',
      painPoint: 'Need to justify AI transformation budget to board',
      existingCustomers: 'EduGlobal, LearnCorp, SkillsFirst',
      valueProp: 'GlobalEdu Corp delivers strategic validation frameworks for enterprise L&D leaders, providing board-ready business cases for AI transformation initiatives with proven ROI models.',
      leads: generateMockLeads('leader'),
      createdAt: Date.now() - 86400000,
    },
    {
      id: 'search-l2',
      userId: 'leader-1',
      icpOrg: 'Fortune 500 companies with internal innovation labs',
      icpIndividual: 'Innovation Director, VP Strategy, Chief Digital Officer',
      painPoint: 'Lack internal AI expertise to evaluate opportunities',
      existingCustomers: 'InnovateCo, FutureLabs, DigitalFirst',
      valueProp: 'For innovation leaders lacking internal AI expertise, GlobalEdu Corp provides strategic assessment and validation services that accelerate decision-making and reduce project risk.',
      leads: generateMockLeads('leader'),
      createdAt: Date.now() - 259200000,
    },
  ];

  for (const search of [...founderSearches, ...leaderSearches]) {
    await db.put('leadSearches', search);
  }
}

function generateMockLeads(persona: 'founder' | 'leader'): Lead[] {
  const founderLeads: Lead[] = [
    { companyName: 'ScaleUp Tech', description: 'B2B SaaS for HR automation, Series A', whyFit: 'Growing sales team, no outbound process', personaNote: 'Founder-led sales transitioning to team', contactName: 'Sarah Chen', contactTitle: 'VP of Sales', companyWebsite: 'https://scaleuptech.io', companyDetails: 'ScaleUp Tech provides AI-powered HR automation tools for mid-market companies. Founded in 2021, they recently raised $12M Series A and are expanding their sales team from 3 to 15 reps.', linkedinUrl: 'https://linkedin.com/in/sarachen' },
    { companyName: 'DataSync Pro', description: 'Data integration platform, 30 employees', whyFit: 'Recently raised, expanding GTM', personaNote: 'Need to systematize before next round', contactName: 'Michael Torres', contactTitle: 'CEO & Co-founder', companyWebsite: 'https://datasyncpro.com', companyDetails: 'DataSync Pro offers a no-code data integration platform that connects 200+ enterprise apps. 30 employees, $8M raised, targeting Series B in Q3 2024.' },
    { companyName: 'CloudMetrics', description: 'Analytics SaaS for SMBs', whyFit: 'High inbound, zero outbound', personaNote: 'Ready to add outbound channel', contactName: 'Jennifer Walsh', contactTitle: 'Head of Revenue', companyWebsite: 'https://cloudmetrics.io', companyDetails: 'CloudMetrics democratizes enterprise analytics for SMBs with a $49/mo starting price. Strong PLG motion generating 500+ signups/month but no outbound.' },
    { companyName: 'SecureFlow', description: 'Cybersecurity for startups', whyFit: 'Technical founders, sales gap', personaNote: 'Need GTM systematization', contactName: 'David Kim', contactTitle: 'CTO & Co-founder', companyWebsite: 'https://secureflow.dev', companyDetails: 'SecureFlow provides automated security compliance for startups (SOC2, HIPAA). Two technical co-founders with no sales experience, 50 customers acquired through referrals.' },
    { companyName: 'RevOps Hub', description: 'Revenue operations tooling', whyFit: 'Ironic: they need their own medicine', personaNote: 'Perfect case study potential', contactName: 'Amanda Foster', contactTitle: 'Founder & CEO', companyWebsite: 'https://revopshub.com', companyDetails: 'RevOps Hub unifies CRM, billing, and analytics for B2B SaaS. Bootstrapped to $2M ARR but struggling to scale beyond founder-led sales.' },
    { companyName: 'GrowthStack', description: 'Marketing automation, seed stage', whyFit: 'Pre-PMF but has early customers', personaNote: 'Early but high potential', contactName: 'Ryan Martinez', contactTitle: 'CEO', companyWebsite: 'https://growthstack.io', companyDetails: 'GrowthStack is building the next-gen marketing automation platform with AI-first approach. Seed stage, 10 design partners, preparing for public launch.' },
    { companyName: 'PipelineAI', description: 'AI for sales teams', whyFit: 'Competitive but complementary', personaNote: 'Partnership opportunity', contactName: 'Lisa Park', contactTitle: 'VP Business Development', companyWebsite: 'https://pipelineai.co', companyDetails: 'PipelineAI uses ML to predict deal outcomes and recommend next actions. $15M Series A, 200 customers. Potential integration partner.' },
    { companyName: 'DealFlow Pro', description: 'CRM for VCs, 20 employees', whyFit: 'Niche market, needs expansion help', personaNote: 'Expanding to new segments', contactName: 'Chris Anderson', contactTitle: 'Head of Growth', companyWebsite: 'https://dealflowpro.vc', companyDetails: 'DealFlow Pro is the leading CRM for venture capital firms with 300+ VC customers. Looking to expand into PE and family offices.' },
    { companyName: 'SalesEngine', description: 'Sales enablement platform', whyFit: 'Strong product, weak distribution', personaNote: 'Classic founder sales problem', contactName: 'Mark Johnson', contactTitle: 'Founder', companyWebsite: 'https://salesengine.io', companyDetails: 'SalesEngine provides AI-powered sales coaching and content recommendations. Great product with 4.8 G2 rating but only 80 customers due to limited GTM.' },
    { companyName: 'LeadGenius', description: 'Lead scoring tool, Series A', whyFit: 'Has data, needs workflow', personaNote: 'Integration opportunity', contactName: 'Emily Zhang', contactTitle: 'CRO', companyWebsite: 'https://leadgenius.ai', companyDetails: 'LeadGenius offers AI-powered lead scoring using intent data. $10M Series A, 150 customers. Looking for workflow automation partners.' },
  ];

  const leaderLeads: Lead[] = [
    { companyName: 'MegaCorp Learning', description: 'Fortune 500 L&D division', whyFit: 'Board mandate for AI strategy', personaNote: 'Needs external validation for budget', contactName: 'Patricia Williams', contactTitle: 'Chief Learning Officer', companyWebsite: 'https://megacorp.com/learning', companyDetails: 'MegaCorp Learning is the L&D division of a Fortune 100 company with 50,000+ employees. $200M annual training budget, board-mandated AI transformation by 2025.' },
    { companyName: 'GlobalBank Academy', description: 'Banking sector training arm', whyFit: 'Regulatory pressure to modernize', personaNote: 'Compliance-driven transformation', contactName: 'Robert Chen', contactTitle: 'VP Learning & Development', companyWebsite: 'https://globalbank.com/academy', companyDetails: 'GlobalBank Academy trains 80,000 employees across 40 countries. Facing regulatory pressure to modernize compliance training with AI-powered personalization.' },
    { companyName: 'TechGiant University', description: 'Internal learning platform', whyFit: 'Competing with startups for talent', personaNote: 'Strategic urgency', contactName: 'Sandra Miller', contactTitle: 'Director of Innovation', companyWebsite: 'https://techgiant.com/university', companyDetails: 'TechGiant University serves 120,000 employees with internal upskilling. Losing talent to startups, need to modernize learning experience.' },
    { companyName: 'HealthCare Learning', description: 'Healthcare training provider', whyFit: 'AI adoption lagging industry', personaNote: 'Risk of disruption', contactName: 'Dr. James Wilson', contactTitle: 'Chief Medical Education Officer', companyWebsite: 'https://healthcarelearning.org', companyDetails: 'HealthCare Learning provides CME and clinical training to 500+ hospitals. Legacy systems, risk of disruption from AI-native competitors.' },
    { companyName: 'RetailU', description: 'Retail workforce development', whyFit: 'High turnover, training costs', personaNote: 'Clear ROI story', contactName: 'Michelle Brown', contactTitle: 'SVP People & Culture', companyWebsite: 'https://retailu.com', companyDetails: 'RetailU trains 200,000 retail workers annually with 150% turnover. $50M training budget, desperate for efficiency gains through AI.' },
    { companyName: 'ManufacturePro', description: 'Industrial training division', whyFit: 'Skills gap crisis', personaNote: 'Urgent transformation need', contactName: 'Thomas Anderson', contactTitle: 'Head of Workforce Development', companyWebsite: 'https://manufacturepro.com/training', companyDetails: 'ManufacturePro faces critical skills gap with 40% of workforce retiring in 5 years. Need AI-powered knowledge transfer and training acceleration.' },
    { companyName: 'FinServ Academy', description: 'Financial services training', whyFit: 'Digital transformation mandate', personaNote: 'Budget available', contactName: 'Katherine Lee', contactTitle: 'Chief Digital Officer', companyWebsite: 'https://finservacademy.com', companyDetails: 'FinServ Academy is the training arm of a top-10 US bank. $100M digital transformation budget allocated for AI-powered learning initiatives.' },
    { companyName: 'ConsultCo Learning', description: 'Big 4 internal L&D', whyFit: 'Need to practice what they preach', personaNote: 'Reputation at stake', contactName: 'Andrew Thompson', contactTitle: 'Global Head of Learning', companyWebsite: 'https://consultco.com/learning', companyDetails: 'ConsultCo Learning trains 300,000 consultants globally. Advising clients on AI but internal learning is outdated - reputation risk.' },
    { companyName: 'EnergyEd', description: 'Energy sector training', whyFit: 'Green transition training needs', personaNote: 'Massive reskilling required', contactName: 'Diana Ross', contactTitle: 'VP Talent & Learning', companyWebsite: 'https://energyed.com', companyDetails: 'EnergyEd must reskill 50,000 workers for green energy transition. Government incentives available, urgent 3-year timeline.' },
    { companyName: 'GovLearn', description: 'Government training agency', whyFit: 'Modernization initiative', personaNote: 'Long sales cycle but large deal', contactName: 'William Davis', contactTitle: 'Deputy Director', companyWebsite: 'https://govlearn.gov', companyDetails: 'GovLearn is a federal agency responsible for training 2M government employees. $500M modernization initiative, 18-month procurement cycle.' },
  ];

  return persona === 'founder' ? founderLeads : leaderLeads;
}

export { generateMockLeads };
