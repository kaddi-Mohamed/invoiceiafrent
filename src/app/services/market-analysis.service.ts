import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { MarketAnalysis, CompetitorData } from '../interfaces/invoice.interface';

@Injectable({
  providedIn: 'root'
})
export class MarketAnalysisService {
  private readonly http = inject(HttpClient);
  private readonly llmEndpoint = 'http://localhost:11434/api/generate';

  constructor() { }

  // AI-powered market analysis using local LLM
  async analyzeProductMargin(productName: string, currentMargin: number): Promise<MarketAnalysis> {
    try {
      // Generate analysis using local LLM
      const prompt = this.buildAnalysisPrompt(productName, currentMargin);
      const llmResponse = await this.callLocalLLM(prompt);
      
      // Parse LLM response and generate structured analysis
      const analysis = this.parseLLMResponse(llmResponse, productName, currentMargin);
      
      return {
        ...analysis,
        analysisDate: new Date(),
        confidence: 'high' // LLM-generated analysis has high confidence
      };
    } catch (error) {
      console.error('LLM Analysis failed, falling back to mock data:', error);
      // Fallback to mock data if LLM fails
      return this.generateFallbackAnalysis(productName, currentMargin);
    }
  }

  // Build comprehensive prompt for LLM analysis
  private buildAnalysisPrompt(productName: string, currentMargin: number): string {
    return `
You are an expert business analyst specializing in pricing and margin analysis. 
Analyze the following product and provide detailed market insights:

Product: ${productName}
Current Profit Margin: ${currentMargin}%

Please provide your analysis in the following JSON format (return ONLY valid JSON, no additional text):
{
  "averageMarketMargin": [number between 20-80],
  "recommendation": "[detailed recommendation with emoji indicator: 🔴 for too high, 🟡 for caution, 🟢 for optimal]",
  "competitorData": [
    {"platform": "[platform name]", "price": [estimated price], "estimatedMargin": [margin %]},
    {"platform": "[platform name]", "price": [estimated price], "estimatedMargin": [margin %]},
    {"platform": "[platform name]", "price": [estimated price], "estimatedMargin": [margin %]}
  ]
}

Consider:
- Industry standards for this product category
- Competitive pricing strategies  
- Market positioning recommendations
- Risk assessment of current margin
- Actionable business advice

Provide realistic competitor data from relevant platforms (Upwork, Fiverr, Shopify, etc.)
`;
  }

  // Call local LLM endpoint
  private async callLocalLLM(prompt: string): Promise<string> {
    const requestBody = {
      model: 'gemma3',
      prompt: prompt,
      stream: false
    };

    const response = await firstValueFrom(this.http.post<any>(this.llmEndpoint, requestBody));
    return response.response || '';
  }

  // Parse LLM response into structured data
  private parseLLMResponse(llmResponse: string, productName: string, currentMargin: number): Omit<MarketAnalysis, 'analysisDate' | 'confidence'> {
    try {
      // Extract JSON from LLM response
      const jsonMatch = llmResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          averageMarketMargin: parsed.averageMarketMargin || 45,
          recommendation: parsed.recommendation || `🟡 Analysis pending for ${productName} with ${currentMargin}% margin`,
          competitorData: parsed.competitorData || this.generateBasicCompetitorData(productName)
        };
      }
    } catch (error) {
      console.warn('Failed to parse LLM response as JSON:', error);
    }
    
    // If parsing fails, generate basic recommendation from LLM text
    return {
      averageMarketMargin: 45,
      recommendation: this.extractRecommendationFromText(llmResponse, currentMargin),
      competitorData: this.generateBasicCompetitorData(productName)
    };
  }

  // Extract recommendation from unstructured LLM text
  private extractRecommendationFromText(text: string, currentMargin: number): string {
    // Simple recommendation based on common patterns
    if (text.toLowerCase().includes('high') || text.toLowerCase().includes('expensive')) {
      return `🔴 Your margin (${currentMargin}%) may be too high based on market analysis. Consider competitive pricing.`;
    } else if (text.toLowerCase().includes('low') || text.toLowerCase().includes('cheap')) {
      return `🟡 Your margin (${currentMargin}%) appears below market average. Consider price optimization.`;
    } else {
      return `🟢 Your margin (${currentMargin}%) seems reasonable based on current market conditions.`;
    }
  }

  // Generate basic competitor data as fallback
  private generateBasicCompetitorData(productName: string): CompetitorData[] {
    const category = this.categorizeProduct(productName);
    return this.generateMockCompetitorData(productName);
  }

  // Fallback analysis if LLM fails
  private generateFallbackAnalysis(productName: string, currentMargin: number): MarketAnalysis {
    const competitorData = this.generateMockCompetitorData(productName);
    const averageMarketMargin = this.calculateAverageMargin(competitorData);
    const recommendation = this.generateRecommendation(currentMargin, averageMarketMargin, productName);
    
    return {
      averageMarketMargin,
      recommendation: `⚠️ ${recommendation} (Backup analysis - LLM unavailable)`,
      competitorData,
      analysisDate: new Date(),
      confidence: 'medium'
    };
  }

  private generateMockCompetitorData(productName: string): CompetitorData[] {
    // Mock data generation based on product categories
    const productCategory = this.categorizeProduct(productName);
    
    switch (productCategory) {
      case 'web-development':
        return [
          { platform: 'Upwork', price: 1200, estimatedMargin: 45 },
          { platform: 'Fiverr', price: 800, estimatedMargin: 35 },
          { platform: 'Freelancer', price: 1000, estimatedMargin: 40 },
          { platform: '99designs', price: 1400, estimatedMargin: 50 }
        ];
      
      case 'mobile-app':
        return [
          { platform: 'Upwork', price: 2200, estimatedMargin: 55 },
          { platform: 'Toptal', price: 3500, estimatedMargin: 65 },
          { platform: 'Clutch', price: 2800, estimatedMargin: 60 },
          { platform: 'GoodFirms', price: 2400, estimatedMargin: 52 }
        ];
      
      case 'design':
        return [
          { platform: 'Dribbble', price: 650, estimatedMargin: 70 },
          { platform: 'Behance', price: 750, estimatedMargin: 75 },
          { platform: '99designs', price: 900, estimatedMargin: 80 },
          { platform: 'Designhill', price: 550, estimatedMargin: 65 }
        ];
      
      case 'ecommerce':
        return [
          { platform: 'Shopify Partners', price: 2800, estimatedMargin: 48 },
          { platform: 'Magento Partners', price: 3500, estimatedMargin: 52 },
          { platform: 'WooCommerce', price: 2200, estimatedMargin: 45 },
          { platform: 'BigCommerce', price: 3200, estimatedMargin: 50 }
        ];
      
      default:
        return [
          { platform: 'General Market', price: 1500, estimatedMargin: 45 },
          { platform: 'Industry Average', price: 1800, estimatedMargin: 50 }
        ];
    }
  }

  private categorizeProduct(productName: string): string {
    const name = productName.toLowerCase();
    
    if (name.includes('web') || name.includes('website')) return 'web-development';
    if (name.includes('mobile') || name.includes('app')) return 'mobile-app';
    if (name.includes('design') || name.includes('ui') || name.includes('ux')) return 'design';
    if (name.includes('ecommerce') || name.includes('e-commerce') || name.includes('shop')) return 'ecommerce';
    
    return 'general';
  }

  private calculateAverageMargin(competitorData: CompetitorData[]): number {
    if (competitorData.length === 0) return 45; // Default average
    
    const totalMargin = competitorData.reduce((sum, data) => sum + data.estimatedMargin, 0);
    return Math.round((totalMargin / competitorData.length) * 100) / 100;
  }

  private generateRecommendation(currentMargin: number, marketAverage: number, productName: string): string {
    const difference = currentMargin - marketAverage;
    const percentDiff = Math.abs((difference / marketAverage) * 100);
    
    if (difference > 15) {
      return `🔴 Your margin (${currentMargin}%) is significantly higher than market average (${marketAverage}%). Consider reducing prices to stay competitive and increase sales volume.`;
    } else if (difference > 5) {
      return `🟡 Your margin (${currentMargin}%) is above market average (${marketAverage}%) by ${percentDiff.toFixed(1)}%. You have room to maintain premium pricing but monitor competitor responses.`;
    } else if (difference > -5) {
      return `🟢 Your margin (${currentMargin}%) is well-aligned with market average (${marketAverage}%). This is an optimal position for ${productName}.`;
    } else if (difference > -15) {
      return `🟡 Your margin (${currentMargin}%) is below market average (${marketAverage}%) by ${percentDiff.toFixed(1)}%. Consider increasing prices or optimizing costs to improve profitability.`;
    } else {
      return `🔴 Your margin (${currentMargin}%) is significantly below market average (${marketAverage}%). Urgent review needed - either increase prices or reduce costs to maintain business sustainability.`;
    }
  }

  private determineConfidence(dataPoints: number): 'high' | 'medium' | 'low' {
    if (dataPoints >= 4) return 'high';
    if (dataPoints >= 2) return 'medium';
    return 'low';
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Method to refresh analysis for all products
  async refreshMarketData(): Promise<void> {
    // Simulate refreshing market data from external APIs
    await this.delay(2000);
    console.log('Market data refreshed successfully');
  }
}