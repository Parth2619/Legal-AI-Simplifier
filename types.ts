export interface KeyClause {
  clause: string;
  explanation: string;
}

export interface Risk {
  risk: string;
  recommendation: string;
}

export interface AnalysisResult {
  summary: string;
  keyClauses: KeyClause[];
  risks: Risk[];
  nextSteps: string[];
}

export interface ChatHistoryItem {
    id: string;
    fileName: string;
    analysis: AnalysisResult;
    timestamp: number;
}
