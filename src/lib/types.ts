export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export interface Client {
  id: string;
  name: string;
  contactEmail: string | null;
  status: 'active' | 'inactive' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface ProofPack {
  id: string;
  clientId: string;
  name: string;
  description: string | null;
  targetRoiMetric: string | null;
  targetRoiValue: number | null;
  campaignPeriodStart: string | null;
  campaignPeriodEnd: string | null;
  reportTemplateId: string | null;
  status: 'draft' | 'in_progress' | 'pending_review' | 'ready_for_export' | 'exported';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignResult {
  id: string;
  proofPackId: string;
  metricName: string;
  metricValue: number;
  metricUnit: string | null; // e.g., 'count', 'currency', 'percentage', 'ratio'
  campaignName: string | null;
  sourcePlatform: string | null; // e.g., 'Google Ads', 'Facebook Ads'
  resultDate: string | null; // YYYY-MM-DD
  notes: string | null;
  status: 'pending_review' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface InputSource {
  id: string;
  proofPackId: string;
  name: string;
  type: 'csv_upload' | 'manual_entry' | 'api_integration' | 'url_paste';
  sourceDataUrl: string | null; // URL for CSV, API endpoint, etc.
  description: string | null;
  status: 'pending' | 'processed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

// --- Utility Types for Dashboard/Activity ---
export type RecentActivityItem = {
  id: string;
  action: string;
  user: string;
  avatar: string;
  time: string;
  type: 'create' | 'update' | 'delete' | 'export'; // Specific activity types
};

export type StatKey = 'totalProofPacks' | 'packsReadyForExport' | 'pendingIntakeItems' | 'avgPackCompletionTime' | 'newPacksLast30Days' | 'roiDemonstrated';