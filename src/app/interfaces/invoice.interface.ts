export interface Invoice {
  id: number;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue';
  description: string;
  productName?: string;
  costPrice?: number;
  profitMargin?: number; // Percentage
  marketAnalysis?: MarketAnalysis;
}

export interface MarketAnalysis {
  averageMarketMargin: number;
  recommendation: string;
  competitorData: CompetitorData[];
  analysisDate: Date;
  confidence: 'high' | 'medium' | 'low';
}

export interface CompetitorData {
  platform: string;
  price: number;
  estimatedMargin: number;
}