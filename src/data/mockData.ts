// ─────────────────────────────────────────
// Mock data for PreBookKaro Enterprise RMS
// ─────────────────────────────────────────

export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type PipelineStage = 'Sourcing' | 'Screening' | 'Technical' | 'Client Review' | 'Offer' | 'Placed'
export type CandidateStatus = 'active' | 'on_hold' | 'rejected' | 'placed'
export type ClientStatus = 'active' | 'prospect' | 'onboarding' | 'key_account' | 'inactive'
export type PlacementStatus = 'confirmed' | 'pending_invoice' | 'invoiced' | 'paid'

export interface KPI {
  label: string
  value: string
  change: number
  unit?: string
}

export interface Candidate {
  id: string
  name: string
  initials: string
  role: string
  company: string
  stage: PipelineStage
  experience: number
  skills: string[]
  expectedCTC: number
  currentCTC: number
  location: string
  status: CandidateStatus
  priority: Priority
  recruiter: string
  lastActivity: string
  matchScore: number
  avatarColor: string
}

export interface Client {
  id: string
  name: string
  industry: string
  logo: string
  logoColor: string
  status: ClientStatus
  activeJobs: number
  totalPlacements: number
  revenue: number
  contactName: string
  contactEmail: string
  contactPhone: string
  billRate: number
  relationshipScore: number
  joinedDate: string
  lastInteraction: string
}

export interface Requirement {
  id: string
  title: string
  client: string
  skills: string[]
  experience: string
  openSeats: number
  filledSeats: number
  priority: Priority
  recruiterAssigned: string
  budget: string
  postedDate: string
  deadline: string
  status: 'open' | 'sourcing' | 'interviewing' | 'closed'
  matchScore: number
}

export interface Placement {
  id: string
  candidateName: string
  candidateRole: string
  clientName: string
  startDate: string
  salary: number
  fee: number
  feePercent: number
  status: PlacementStatus
  recruiter: string
  invoiceDate?: string
  paymentDate?: string
}

export interface ActivityItem {
  id: string
  type: 'submission' | 'interview' | 'placement' | 'note' | 'offer' | 'feedback'
  message: string
  time: string
  user: string
}

export const kpiData: KPI[] = [
  { label: 'Active Requisitions', value: '47', change: 12 },
  { label: 'Submissions (MTD)', value: '183', change: 8 },
  { label: 'Interviews Scheduled', value: '32', change: -5 },
  { label: 'Placements (MTD)', value: '11', change: 22 },
  { label: 'Revenue (MTD)', value: '₹28.4L', change: 18 },
  { label: 'Avg Time-to-Fill', value: '21d', change: -8 },
]

export const candidates: Candidate[] = [
  {
    id: 'c1',
    name: 'Aditya Sharma',
    initials: 'AS',
    role: 'Senior Full Stack Engineer',
    company: 'Razorpay',
    stage: 'Technical',
    experience: 6,
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
    expectedCTC: 2800000,
    currentCTC: 2200000,
    location: 'Bangalore',
    status: 'active',
    priority: 'high',
    recruiter: 'Priya K.',
    lastActivity: '2026-07-27T09:30:00Z',
    matchScore: 94,
    avatarColor: '#2563eb',
  },
  {
    id: 'c2',
    name: 'Sneha Reddy',
    initials: 'SR',
    role: 'DevOps Engineer',
    company: 'Infosys',
    stage: 'Client Review',
    experience: 5,
    skills: ['Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'GCP'],
    expectedCTC: 2400000,
    currentCTC: 1800000,
    location: 'Hyderabad',
    status: 'active',
    priority: 'critical',
    recruiter: 'Rohit M.',
    lastActivity: '2026-07-27T11:00:00Z',
    matchScore: 91,
    avatarColor: '#7c3aed',
  },
  {
    id: 'c3',
    name: 'Karan Mehta',
    initials: 'KM',
    role: 'Product Manager',
    company: 'Zomato',
    stage: 'Offer',
    experience: 8,
    skills: ['Product Strategy', 'Analytics', 'Agile', 'SQL', 'Figma'],
    expectedCTC: 4000000,
    currentCTC: 3200000,
    location: 'Delhi',
    status: 'active',
    priority: 'critical',
    recruiter: 'Priya K.',
    lastActivity: '2026-07-26T16:45:00Z',
    matchScore: 88,
    avatarColor: '#059669',
  },
  {
    id: 'c4',
    name: 'Riya Patel',
    initials: 'RP',
    role: 'Data Scientist',
    company: 'Flipkart',
    stage: 'Screening',
    experience: 4,
    skills: ['Python', 'ML', 'TensorFlow', 'Spark', 'Tableau'],
    expectedCTC: 2000000,
    currentCTC: 1600000,
    location: 'Pune',
    status: 'active',
    priority: 'medium',
    recruiter: 'Anjali S.',
    lastActivity: '2026-07-25T14:20:00Z',
    matchScore: 82,
    avatarColor: '#dc2626',
  },
  {
    id: 'c5',
    name: 'Vikram Nair',
    initials: 'VN',
    role: 'Android Developer',
    company: 'OLA',
    stage: 'Sourcing',
    experience: 3,
    skills: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'Room DB'],
    expectedCTC: 1600000,
    currentCTC: 1200000,
    location: 'Chennai',
    status: 'active',
    priority: 'low',
    recruiter: 'Rohit M.',
    lastActivity: '2026-07-24T10:00:00Z',
    matchScore: 76,
    avatarColor: '#ea580c',
  },
  {
    id: 'c6',
    name: 'Divya Krishnan',
    initials: 'DK',
    role: 'Backend Engineer',
    company: 'PayTM',
    stage: 'Placed',
    experience: 5,
    skills: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Redis'],
    expectedCTC: 2600000,
    currentCTC: 2100000,
    location: 'Noida',
    status: 'placed',
    priority: 'medium',
    recruiter: 'Priya K.',
    lastActivity: '2026-07-20T09:00:00Z',
    matchScore: 95,
    avatarColor: '#0891b2',
  },
]

export const clients: Client[] = [
  {
    id: 'cl1',
    name: 'Tata Consultancy Services',
    industry: 'IT Services',
    logo: 'TCS',
    logoColor: '#1d4ed8',
    status: 'key_account',
    activeJobs: 14,
    totalPlacements: 89,
    revenue: 18500000,
    contactName: 'Ramesh Iyer',
    contactEmail: 'r.iyer@tcs.com',
    contactPhone: '+91 98765 43210',
    billRate: 22,
    relationshipScore: 96,
    joinedDate: '2023-01-15',
    lastInteraction: '2026-07-26T11:00:00Z',
  },
  {
    id: 'cl2',
    name: 'Razorpay',
    industry: 'Fintech',
    logo: 'RZP',
    logoColor: '#7c3aed',
    status: 'active',
    activeJobs: 7,
    totalPlacements: 23,
    revenue: 5400000,
    contactName: 'Neha Joshi',
    contactEmail: 'neha.joshi@razorpay.com',
    contactPhone: '+91 98123 45678',
    billRate: 20,
    relationshipScore: 88,
    joinedDate: '2024-03-10',
    lastInteraction: '2026-07-27T09:30:00Z',
  },
  {
    id: 'cl3',
    name: 'Infosys Ltd.',
    industry: 'IT Services',
    logo: 'INFY',
    logoColor: '#0d9488',
    status: 'key_account',
    activeJobs: 21,
    totalPlacements: 134,
    revenue: 28900000,
    contactName: 'Suresh Kumar',
    contactEmail: 's.kumar@infosys.com',
    contactPhone: '+91 80001 23456',
    billRate: 18,
    relationshipScore: 92,
    joinedDate: '2022-06-01',
    lastInteraction: '2026-07-27T14:00:00Z',
  },
  {
    id: 'cl4',
    name: 'Swiggy',
    industry: 'Food-Tech',
    logo: 'SWG',
    logoColor: '#ea580c',
    status: 'active',
    activeJobs: 5,
    totalPlacements: 18,
    revenue: 3200000,
    contactName: 'Ananya Rao',
    contactEmail: 'ananya.rao@swiggy.in',
    contactPhone: '+91 98901 23456',
    billRate: 19,
    relationshipScore: 78,
    joinedDate: '2024-08-22',
    lastInteraction: '2026-07-22T10:00:00Z',
  },
  {
    id: 'cl5',
    name: 'PhonePe',
    industry: 'Payments',
    logo: 'PPE',
    logoColor: '#7c3aed',
    status: 'prospect',
    activeJobs: 0,
    totalPlacements: 0,
    revenue: 0,
    contactName: 'Arjun Sinha',
    contactEmail: 'arjun.s@phonepe.com',
    contactPhone: '+91 97801 23456',
    billRate: 21,
    relationshipScore: 45,
    joinedDate: '2026-06-15',
    lastInteraction: '2026-07-15T15:30:00Z',
  },
  {
    id: 'cl6',
    name: 'BYJU\'S',
    industry: 'EdTech',
    logo: 'BYJ',
    logoColor: '#dc2626',
    status: 'inactive',
    activeJobs: 0,
    totalPlacements: 12,
    revenue: 2100000,
    contactName: 'Meera Thomas',
    contactEmail: 'meera.thomas@byjus.com',
    contactPhone: '+91 94501 23456',
    billRate: 16,
    relationshipScore: 38,
    joinedDate: '2023-11-20',
    lastInteraction: '2026-05-10T09:00:00Z',
  },
]

export const requirements: Requirement[] = [
  {
    id: 'r1',
    title: 'Senior React Developer',
    client: 'Razorpay',
    skills: ['React', 'TypeScript', 'GraphQL', 'AWS'],
    experience: '5-8 years',
    openSeats: 3,
    filledSeats: 1,
    priority: 'critical',
    recruiterAssigned: 'Priya K.',
    budget: '₹28-36 LPA',
    postedDate: '2026-07-10',
    deadline: '2026-08-10',
    status: 'interviewing',
    matchScore: 91,
  },
  {
    id: 'r2',
    title: 'DevOps Lead',
    client: 'Infosys Ltd.',
    skills: ['Kubernetes', 'Terraform', 'GCP', 'Python'],
    experience: '7-10 years',
    openSeats: 2,
    filledSeats: 0,
    priority: 'high',
    recruiterAssigned: 'Rohit M.',
    budget: '₹32-42 LPA',
    postedDate: '2026-07-15',
    deadline: '2026-08-15',
    status: 'sourcing',
    matchScore: 85,
  },
  {
    id: 'r3',
    title: 'Product Manager – Payments',
    client: 'PhonePe',
    skills: ['Product Strategy', 'Payments', 'Analytics', 'Leadership'],
    experience: '6-10 years',
    openSeats: 1,
    filledSeats: 0,
    priority: 'high',
    recruiterAssigned: 'Anjali S.',
    budget: '₹40-55 LPA',
    postedDate: '2026-07-18',
    deadline: '2026-08-30',
    status: 'open',
    matchScore: 79,
  },
  {
    id: 'r4',
    title: 'Data Scientist – ML Ops',
    client: 'Swiggy',
    skills: ['Python', 'MLOps', 'Spark', 'GCP', 'dbt'],
    experience: '3-6 years',
    openSeats: 4,
    filledSeats: 2,
    priority: 'medium',
    recruiterAssigned: 'Priya K.',
    budget: '₹18-28 LPA',
    postedDate: '2026-07-05',
    deadline: '2026-07-31',
    status: 'interviewing',
    matchScore: 88,
  },
  {
    id: 'r5',
    title: 'Android SDK Engineer',
    client: 'TCS',
    skills: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Coroutines'],
    experience: '3-5 years',
    openSeats: 6,
    filledSeats: 3,
    priority: 'medium',
    recruiterAssigned: 'Rohit M.',
    budget: '₹14-22 LPA',
    postedDate: '2026-07-01',
    deadline: '2026-08-01',
    status: 'sourcing',
    matchScore: 76,
  },
  {
    id: 'r6',
    title: 'Backend Architect – Java',
    client: 'Infosys Ltd.',
    skills: ['Java 17', 'Spring Boot', 'Kafka', 'Microservices', 'Redis'],
    experience: '8-12 years',
    openSeats: 2,
    filledSeats: 2,
    priority: 'low',
    recruiterAssigned: 'Anjali S.',
    budget: '₹36-50 LPA',
    postedDate: '2026-06-20',
    deadline: '2026-07-20',
    status: 'closed',
    matchScore: 95,
  },
]

export const placements: Placement[] = [
  {
    id: 'p1',
    candidateName: 'Divya Krishnan',
    candidateRole: 'Backend Engineer',
    clientName: 'Infosys Ltd.',
    startDate: '2026-07-28',
    salary: 2600000,
    fee: 572000,
    feePercent: 22,
    status: 'confirmed',
    recruiter: 'Priya K.',
  },
  {
    id: 'p2',
    candidateName: 'Arjun Das',
    candidateRole: 'Cloud Architect',
    clientName: 'TCS',
    startDate: '2026-07-15',
    salary: 4800000,
    fee: 960000,
    feePercent: 20,
    status: 'invoiced',
    recruiter: 'Rohit M.',
    invoiceDate: '2026-07-16',
  },
  {
    id: 'p3',
    candidateName: 'Meghna Roy',
    candidateRole: 'UX Designer',
    clientName: 'Razorpay',
    startDate: '2026-07-01',
    salary: 2200000,
    fee: 440000,
    feePercent: 20,
    status: 'paid',
    recruiter: 'Anjali S.',
    invoiceDate: '2026-07-02',
    paymentDate: '2026-07-20',
  },
  {
    id: 'p4',
    candidateName: 'Siddharth Jain',
    candidateRole: 'Frontend Lead',
    clientName: 'Swiggy',
    startDate: '2026-08-01',
    salary: 3200000,
    fee: 640000,
    feePercent: 20,
    status: 'pending_invoice',
    recruiter: 'Priya K.',
  },
]

export const activityFeed: ActivityItem[] = [
  { id: 'a1', type: 'placement', message: 'Divya Krishnan placed at Infosys — ₹5.7L fee confirmed', time: '2026-07-27T12:00:00Z', user: 'Priya K.' },
  { id: 'a2', type: 'interview', message: 'Technical round scheduled for Sneha Reddy with Razorpay CTSO', time: '2026-07-27T10:15:00Z', user: 'Rohit M.' },
  { id: 'a3', type: 'offer', message: 'Offer letter sent to Karan Mehta — ₹40 LPA package', time: '2026-07-26T17:30:00Z', user: 'Priya K.' },
  { id: 'a4', type: 'submission', message: '4 new profiles submitted to TCS for Android SDK role', time: '2026-07-26T14:00:00Z', user: 'Rohit M.' },
  { id: 'a5', type: 'feedback', message: "Positive feedback from Swiggy on Riya Patel's profile", time: '2026-07-25T16:45:00Z', user: 'Anjali S.' },
  { id: 'a6', type: 'note', message: 'New requirement raised by PhonePe — PM for Payments domain', time: '2026-07-25T10:00:00Z', user: 'System' },
]

export const pipelineStages: PipelineStage[] = ['Sourcing', 'Screening', 'Technical', 'Client Review', 'Offer', 'Placed']

export const revenueData = [
  { month: 'Feb', revenue: 12.4, target: 15 },
  { month: 'Mar', revenue: 18.2, target: 18 },
  { month: 'Apr', revenue: 21.6, target: 20 },
  { month: 'May', revenue: 19.8, target: 22 },
  { month: 'Jun', revenue: 24.1, target: 24 },
  { month: 'Jul', revenue: 28.4, target: 26 },
]

export const recruiterLeaderboard = [
  { name: 'Priya K.', placements: 6, revenue: 12800000, pipeline: 18 },
  { name: 'Rohit M.', placements: 3, revenue: 9600000, pipeline: 14 },
  { name: 'Anjali S.', placements: 2, revenue: 5200000, pipeline: 9 },
  { name: 'Deepak R.', placements: 1, revenue: 2800000, pipeline: 6 },
]
