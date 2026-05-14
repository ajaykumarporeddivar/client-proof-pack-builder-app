import {
  DemoUser,
  Client,
  ProofPack,
  CampaignResult,
  InputSource,
  ReportTemplate,
  RecentActivityItem,
  StatKey,
} from './types';

// --- Helper Functions for Data Generation ---
const generateId = (): string => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const generatePastDate = (daysAgo: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 30 + daysAgo));
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

const generateFutureDate = (daysInFuture: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() + Math.floor(Math.random() * 30 + daysInFuture));
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

const generateDateTime = (daysAgo: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 30 + daysAgo));
  date.setHours(date.getHours() - Math.floor(Math.random() * 24));
  date.setMinutes(date.getMinutes() - Math.floor(Math.random() * 60));
  date.setSeconds(date.getSeconds() - Math.floor(Math.random() * 60));
  date.setMilliseconds(0); // Clear milliseconds for cleaner output
  return date.toISOString();
};

// --- DEMO USER ---
export const DEMO_USER: DemoUser = {
  id: generateId(),
  name: 'Olivia Chen',
  email: 'olivia.chen@exampleagency.com',
  role: 'Agency Owner',
  plan: 'Pro Plan',
  avatar: 'OC',
  joinedAt: generatePastDate(365),
};

// --- MOCK CLIENTS ---
const clientNames = [
  "Bloom Digital Co.", "GrowthLink Marketing", "PixelPulse Agency",
  "Stratagem Solutions", "Amplify Brands", "Catalyst Creative",
  "Elevate Impact", "Fusion Digital", "Ignite Campaigns",
  "Momentum Metrics", "Synergy Marketing Hub", "Venture Vision",
  "Apex Insights", "BrandBoost Media", "Creative Canopy"
];

export const MOCK_CLIENTS: Client[] = clientNames.slice(0, 10).map((name, i) => ({
  id: `client-${generateId()}`,
  name: name,
  contactEmail: `contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
  status: i < 8 ? 'active' : (i === 8 ? 'inactive' : 'archived'),
  createdAt: generateDateTime(i * 10),
  updatedAt: generateDateTime(i * 2),
}));

// --- MOCK REPORT TEMPLATES ---
const templateNames = [
  "Standard Monthly Performance", "Quarterly ROI Deep Dive",
  "Social Media Campaign Summary", "Google Ads Impact Report",
  "E-commerce Growth Pack", "Lead Generation Breakdown",
  "Brand Awareness Report", "Website Traffic Analysis",
  "Content Marketing Review", "SEO Performance Update"
];

export const MOCK_REPORT_TEMPLATES: ReportTemplate[] = templateNames.map((name, i) => ({
  id: `template-${generateId()}`,
  name: name,
  description: `A comprehensive template for ${name.toLowerCase()}.`,
  createdAt: generateDateTime(i * 15),
  updatedAt: generateDateTime(i * 3),
}));

// --- MOCK PROOF PACKS ---
const proofPackNames = [
  "Q4 2024 Performance Review", "Holiday Campaign ROI",
  "New Product Launch Impact", "Website Redesign Conversions",
  "Social Media Engagement Boost", "Summer Sale Ad Spend",
  "SEO Organic Growth Report", "Email Nurture Leads",
  "Client Retention Metrics", "Brand Recall Study Results"
];

export const MOCK_PROOF_PACKS: ProofPack[] = proofPackNames.map((name, i) => {
  const client = MOCK_CLIENTS[i % MOCK_CLIENTS.length];
  const template = MOCK_REPORT_TEMPLATES[i % MOCK_REPORT_TEMPLATES.length];
  const statusOptions: ProofPack['status'][] = ['draft', 'in_progress', 'pending_review', 'ready_for_export', 'exported'];
  const priorityOptions: ProofPack['priority'][] = ['low', 'medium', 'high'];

  return {
    id: `pack-${generateId()}`,
    clientId: client.id,
    name: name,
    description: `Proof pack for ${client.name} - ${name}.`,
    targetRoiMetric: i % 3 === 0 ? 'Conversion Rate' : (i % 3 === 1 ? 'ROAS' : null),
    targetRoiValue: i % 3 === 0 ? 0.05 + i * 0.01 : (i % 3 === 1 ? 2.5 + i * 0.2 : null),
    campaignPeriodStart: generatePastDate(180 + i * 5),
    campaignPeriodEnd: generatePastDate(i * 5),
    reportTemplateId: template.id,
    status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
    priority: priorityOptions[Math.floor(Math.random() * priorityOptions.length)],
    dueDate: generateFutureDate(i * 3),
    createdAt: generateDateTime(30 + i * 7),
    updatedAt: generateDateTime(i * 2),
  };
});

// --- MOCK CAMPAIGN RESULTS ---
const metricNames = [
  "Ad Spend", "Impressions", "Clicks", "Conversions",
  "ROAS", "Engagement Rate", "Website Traffic", "Leads Generated",
  "CPL", "CPM", "Reach", "Cost Per Conversion"
];
const sourcePlatforms = [
  "Google Ads", "Facebook Ads", "LinkedIn Ads", "TikTok Ads",
  "Email Marketing", "CRM Data", "Google Analytics", "Instagram"
];
const metricUnits = {
  "Ad Spend": "currency", "Impressions": "count", "Clicks": "count",
  "Conversions": "count", "ROAS": "ratio", "Engagement Rate": "percentage",
  "Website Traffic": "count", "Leads Generated": "count", "CPL": "currency",
  "CPM": "currency", "Reach": "count", "Cost Per Conversion": "currency"
};

export const MOCK_CAMPAIGN_RESULTS: CampaignResult[] = Array.from({ length: 10 }).map((_, i) => {
  const proofPack = MOCK_PROOF_PACKS[i % MOCK_PROOF_PACKS.length];
  const metricName = metricNames[Math.floor(Math.random() * metricNames.length)];
  const metricValue = parseFloat((Math.random() * 1000 + (i * 100)).toFixed(2));
  const statusOptions: CampaignResult['status'][] = ['pending_review', 'approved', 'rejected'];

  return {
    id: `result-${generateId()}`,
    proofPackId: proofPack.id,
    metricName: metricName,
    metricValue: metricValue,
    metricUnit: (metricUnits as Record<string, string>)[metricName] || 'count',
    campaignName: `Campaign Alpha-${i + 1}`,
    sourcePlatform: sourcePlatforms[Math.floor(Math.random() * sourcePlatforms.length)],
    resultDate: generatePastDate(i * 2),
    notes: i % 3 === 0 ? `Key performance indicator for ${proofPack.name}.` : null,
    status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
    createdAt: generateDateTime(i * 5),
    updatedAt: generateDateTime(i),
  };
});

// --- MOCK INPUT SOURCES ---
export const MOCK_INPUT_SOURCES: InputSource[] = Array.from({ length: 10 }).map((_, i) => {
  const proofPack = MOCK_PROOF_PACKS[i % MOCK_PROOF_PACKS.length];
  const typeOptions: InputSource['type'][] = ['csv_upload', 'manual_entry', 'api_integration', 'url_paste'];
  const statusOptions: InputSource['status'][] = ['pending', 'processed', 'archived'];

  return {
    id: `input-${generateId()}`,
    proofPackId: proofPack.id,
    name: `Source for ${proofPack.name} - ${i + 1}`,
    type: typeOptions[Math.floor(Math.random() * typeOptions.length)],
    sourceDataUrl: i % 2 === 0 ? `https://example.com/data/source-${generateId()}.csv` : null,
    description: i % 4 === 0 ? `Raw data intake for initial campaign metrics.` : null,
    status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
    createdAt: generateDateTime(i * 8),
    updatedAt: generateDateTime(i * 2),
  };
});

// --- STATS ---
export const STATS: Record<StatKey, string | number> = {
  totalProofPacks: MOCK_PROOF_PACKS.length,
  packsReadyForExport: MOCK_PROOF_PACKS.filter(p => p.status === 'ready_for_export').length,
  pendingIntakeItems: MOCK_INPUT_SOURCES.filter(i => i.status === 'pending').length,
  avgPackCompletionTime: '4.2 days', // Example
  newPacksLast30Days: MOCK_PROOF_PACKS.filter(p => new Date(p.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length,
  roiDemonstrated: '+24.5%', // Example
};

// --- CHART DATA ---
const generateWeeklyData = (base: number, variance: number, length: number): number[] =>
  Array.from({ length }).map((_, i) =>
    Math.floor(base + (Math.random() - 0.5) * variance * 2 + (i / length) * (variance / 2))
  );

const generateWeeklyLabels = (count: number): string[] => {
  const labels = [];
  const today = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i * 7);
    labels.push(`${d.getMonth() + 1}/${d.getDate()}`);
  }
  return labels;
};


export const CHART_DATA = {
  newProofPacks: generateWeeklyData(8, 3, 12),
  completedPacks: generateWeeklyData(6, 2, 12),
  revenueImpact: [
    18200, 22400, 19800, 25200, 28100, 23500, 31200, 29800, 33100, 30500, 36200, 34800,
  ].map(val => Math.floor(val * (0.8 + Math.random() * 0.4))), // Add some variation to predefined
  labels: generateWeeklyLabels(12),
};

// --- SPARKLINE DATA ---
const generateSparklineData = (base: number, variance: number): number[] =>
  Array.from({ length: 7 }).map(() =>
    Math.floor(base + (Math.random() - 0.5) * variance * 2)
  );

export const SPARKLINE_DATA = {
  totalProofPacks: generateSparklineData(55, 5),
  packsReadyForExport: generateSparklineData(10, 3),
  pendingIntakeItems: generateSparklineData(7, 2),
  newPacksLast30Days: generateSparklineData(15, 4),
};

// --- RECENT ACTIVITY ---
const activityDescriptions = [
  { action: 'Created new proof pack', user: 'Olivia Chen', type: 'create' as const },
  { action: 'Updated status to "in_progress"', user: 'Mark Johnson', type: 'update' as const },
  { action: 'Added campaign results', user: 'Olivia Chen', type: 'create' as const },
  { action: 'Marked input source as processed', user: 'Sarah Lee', type: 'update' as const },
  { action: 'Moved pack to "pending_review"', user: 'Mark Johnson', type: 'update' as const },
  { action: 'Exported proof pack', user: 'Olivia Chen', type: 'export' as const },
  { action: 'Rejected campaign result', user: 'Olivia Chen', type: 'delete' as const },
  { action: 'Reviewed and approved results', user: 'Sarah Lee', type: 'update' as const },
  { action: 'Added new client brief', user: 'Mark Johnson', type: 'create' as const },
  { action: 'Set pack priority to high', user: 'Olivia Chen', type: 'update' as const },
  { action: 'Archived old input source', user: 'Sarah Lee', type: 'delete' as const },
  { action: 'Duplicated template "Monthly Report"', user: 'Olivia Chen', type: 'create' as const },
];

export const RECENT_ACTIVITY: RecentActivityItem[] = Array.from({ length: 12 }).map((_, i) => {
  const client = MOCK_CLIENTS[i % MOCK_CLIENTS.length];
  const activity = activityDescriptions[i % activityDescriptions.length];
  return {
    id: `activity-${generateId()}`,
    action: `${activity.action} for ${client.name}`,
    user: activity.user,
    avatar: activity.user.split(' ').map(n => n[0]).join(''),
    time: `${Math.floor(Math.random() * 59) + 1} minutes ago`, // Realistic recent times
    type: activity.type,
  };
});

// --- HELPER FUNCTION ---
export function getById<T extends { id: string }>(arr: T[], id: string): T | undefined {
  return arr.find(x => x.id === id);
}