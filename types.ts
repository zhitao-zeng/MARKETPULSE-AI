export interface Source {
  title: string;
  url: string;
}

export interface IndexData {
  name: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'flat';
  details?: string; // e.g. Volume or Breadth
}

export interface SectorItem {
  name: string;
  change: string;
  reason: string;
}

export interface ThemeItem {
  theme: string;
  analysis: string;
}

export interface NewsItem {
  time: string;
  source: string;
  content: string;
  impact: string;
}

export interface NewsCategory {
  categoryName: string;
  items: NewsItem[];
}

export interface Scenario {
  name: string; // Base, Bull, Bear
  probability: string;
  description: string;
  triggers: string;
}

export interface WatchListItem {
  item: string;
  reason: string;
}

// --- New Interfaces for Finance Report ---

export interface FinanceNewsItem {
  fact: string;
  timeline: string;
  source: string;
  impactPath: string; // 因果链条
  marketReaction: string;
  uncertainty: string;
  credibility: 'High' | 'Medium' | 'Low';
}

export interface DeepDiveTopic {
  topic: string;
  background: string;
  mechanism: string;
  scenarios: Scenario[];
  takeaways: string[];
}

export interface KeyDataItem {
  indicator: string;
  importance: string;
  source: string;
}

export interface LearningContent {
  concepts: { term: string; definition: string }[];
  quiz: { question: string; answer: string }[];
  dataWatchlist?: KeyDataItem[]; // Added for Finance Report
}

// ----------------------------------------

export interface MarketReport {
  type: 'US' | 'CN' | 'FINANCE'; // Added FINANCE
  title: string;
  generatedDate: string;
  summary: string;
  
  // 1. Snapshot (Optional for Finance)
  indices: IndexData[];
  volatility: {
    vix: string;
    notes: string;
  };
  macro: {
    primary: string; 
    secondary: string; 
    policy: string; 
  };
  flows: {
    analysis: string; 
  };
  commodities: IndexData[];
  
  // 2. Sectors & Themes (Optional for Finance)
  sectorRotation: {
    top: SectorItem[];
    bottom: SectorItem[];
  };
  marketThemes: ThemeItem[]; 
  
  // 3. News
  newsGrouped: NewsCategory[]; // Used for US/CN
  financeNews?: FinanceNewsItem[]; // Used for FINANCE
  
  // 4. Outlook
  outlook: {
    scenarios: Scenario[];
    watchList: WatchListItem[];
  };

  // 5. Special for Finance
  deepDive?: DeepDiveTopic;
  
  // 6. Risks
  risks: string[];
  
  // 7. Learning
  learning: LearningContent;

  sources: Source[];
}

export enum ReportStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}