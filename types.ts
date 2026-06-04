export interface Alert {
  id: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High';
  status: 'Pending' | 'Investigating' | 'Resolved';
  timestamp: string;
  previousAlerts?: string[];
  details: {
    bin: string;
    merchant: string;
    caid: string;
    geography: string;
    issuerName: string;
    acquirerBank: string;
    issuerCountry: string;
    merchantCountry: string;
    attackTaxonomy: string;
  };
}

export interface DiagnosisData {
  fvrData: { time: string; txns: number; fraud: number }[];
  sixMonthTrend: { month: string; txns: number; fraud: number }[];
  historicalPerformance: { date: string; approvals: number; declines: number }[];
  responseCodeBreakdown: { code: string; count: number; description: string }[];
  panHistoryList: { pan: string; hasHistory: boolean; lastTxnDate: string; totalSpend: number }[];
  attackTaxonomyDetails: {
    posEntryModeShift: string;
    concentrationAmount: string;
    historicalActivity: string;
  };
  sixMonthSummary: {
    panHistory: string;
    similarTxns: string;
    mfaStatus: string;
    patterns: string[];
    declineAnalysis: string;
    velocityRetries: string;
  };
  recommendation: 'True Positive' | 'False Positive';
  recommendedBlockRule?: {
    rule: string;
    variables: string[];
    impact: string;
  };
  summary: string;
}

export interface SOPStep {
  step: string;
  guidance: string;
}

export interface SOPContent {
  analysis: SOPStep[];
  containment: SOPStep[];
  communication: SOPStep[];
  verification: SOPStep[];
  postIncident: SOPStep[];
}

export interface EmailTemplate {
  issuer: string;
  subject: string;
  body: string;
}

export interface Artifact {
  name: string;
  type: string;
  size: string;
}
