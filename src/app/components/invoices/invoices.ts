import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Invoice, MarketAnalysis } from '../../interfaces/invoice.interface';
import { MarketAnalysisService } from '../../services/market-analysis.service';
import { AddInvoiceForm, NewInvoice } from './add-invoice-form/add-invoice-form';

@Component({
  selector: 'app-invoices',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, AddInvoiceForm],
  templateUrl: './invoices.html',
  styleUrl: './invoices.css'
})
export class Invoices {
  // Loading state for AI analysis
  analysisLoading = signal<Set<number>>(new Set());
  private readonly marketAnalysisService = inject(MarketAnalysisService);

  // Sample invoice data with margin information
  invoices = signal<Invoice[]>([
    {
      id: 1,
      invoiceNumber: 'INV-001',
      customerName: 'John Doe',
      amount: 1500.00,
      dueDate: new Date('2026-02-15'),
      status: 'pending',
      description: 'Web development services',
      productName: 'Website Development',
      costPrice: 900,
      profitMargin: 40.0
    },
    {
      id: 2,
      invoiceNumber: 'INV-002',
      customerName: 'Jane Smith',
      amount: 2750.50,
      dueDate: new Date('2026-02-10'),
      status: 'paid',
      description: 'Mobile app development',
      productName: 'Mobile App Development',
      costPrice: 1375.25,
      profitMargin: 50.0
    },
    {
      id: 3,
      invoiceNumber: 'INV-003',
      customerName: 'Bob Johnson',
      amount: 890.25,
      dueDate: new Date('2026-01-30'),
      status: 'overdue',
      description: 'UI/UX design consultation',
      productName: 'UI/UX Design',
      costPrice: 267.08,
      profitMargin: 70.0
    },
    {
      id: 4,
      invoiceNumber: 'INV-004',
      customerName: 'Alice Brown',
      amount: 3200.00,
      dueDate: new Date('2026-02-20'),
      status: 'pending',
      description: 'E-commerce platform setup',
      productName: 'E-commerce Development',
      costPrice: 1600,
      profitMargin: 50.0
    }
  ]);

  addInvoice(newInvoice: NewInvoice): void {
    const nextId = this.invoices().reduce((maxId, invoice) => Math.max(maxId, invoice.id), 0) + 1;
    const invoice: Invoice = {
      id: nextId,
      ...newInvoice
    };

    this.invoices.update(current => [invoice, ...current]);
  }

  // Method to analyze margin using AI
  async analyzeMargin(invoice: Invoice): Promise<void> {
    if (!invoice.productName || invoice.profitMargin === undefined) {
      alert('Product name and profit margin are required for analysis');
      return;
    }

    // Add invoice ID to loading set
    const currentLoading = this.analysisLoading();
    currentLoading.add(invoice.id);
    this.analysisLoading.set(new Set(currentLoading));

    try {
      const analysis = await this.marketAnalysisService.analyzeProductMargin(
        invoice.productName,
        invoice.profitMargin
      );

      // Update the invoice with analysis data
      const currentInvoices = this.invoices();
      const updatedInvoices = currentInvoices.map(inv =>
        inv.id === invoice.id ? { ...inv, marketAnalysis: analysis } : inv
      );
      this.invoices.set(updatedInvoices);

    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze margin. Please try again.');
    } finally {
      // Remove invoice ID from loading set
      const currentLoading = this.analysisLoading();
      currentLoading.delete(invoice.id);
      this.analysisLoading.set(new Set(currentLoading));
    }
  }

  // Method to check if analysis is loading for specific invoice
  isAnalysisLoading(invoiceId: number): boolean {
    return this.analysisLoading().has(invoiceId);
  }

  // Method to get margin recommendation class
  getMarginRecommendationClass(recommendation: string): string {
    if (recommendation.includes('🔴')) {
      return 'bg-red-50 border-red-200 text-red-800';
    } else if (recommendation.includes('🟡')) {
      return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    } else if (recommendation.includes('🟢')) {
      return 'bg-green-50 border-green-200 text-green-800';
    }
    return 'bg-gray-50 border-gray-200 text-gray-800';
  }

  // Method to get confidence badge class
  getConfidenceClass(confidence: string): string {
    switch (confidence) {
      case 'high':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  // Method to format percentage
  formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }

  // Method to update an invoice
  updateInvoice(invoice: Invoice): void {
    console.log('Update invoice:', invoice);
    // Here you would typically open a modal or navigate to an edit form
    alert(`Update invoice ${invoice.invoiceNumber} for ${invoice.customerName}`);
    
    // Example of updating the status (you can expand this)
    const currentInvoices = this.invoices();
    const updatedInvoices = currentInvoices.map(inv => 
      inv.id === invoice.id 
        ? { ...inv, status: inv.status === 'pending' ? 'paid' : 'pending' as 'pending' | 'paid' | 'overdue' }
        : inv
    );
    this.invoices.set(updatedInvoices);
  }

  // Method to delete an invoice
  deleteInvoice(invoice: Invoice): void {
    console.log('Delete invoice:', invoice);
    
    if (confirm(`Are you sure you want to delete invoice ${invoice.invoiceNumber}?`)) {
      const currentInvoices = this.invoices();
      const filteredInvoices = currentInvoices.filter(inv => inv.id !== invoice.id);
      this.invoices.set(filteredInvoices);
      alert(`Invoice ${invoice.invoiceNumber} has been deleted successfully!`);
    }
  }

  // Helper method to get status badge class
  getStatusClass(status: string): string {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  // Helper method to format currency
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  // Helper method to format date
  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  }

  // Helper methods for invoice counts
  getTotalInvoices(): number {
    return this.invoices().length;
  }

  getPaidInvoicesCount(): number {
    return this.invoices().filter(inv => inv.status === 'paid').length;
  }

  getOverdueInvoicesCount(): number {
    return this.invoices().filter(inv => inv.status === 'overdue').length;
  }

  // Helper methods for margin analytics
  getAverageMargin(): number {
    const invoicesWithMargin = this.invoices().filter(inv => inv.profitMargin !== undefined);
    if (invoicesWithMargin.length === 0) return 0;
    
    const totalMargin = invoicesWithMargin.reduce((sum, inv) => sum + (inv.profitMargin || 0), 0);
    return totalMargin / invoicesWithMargin.length;
  }

  getAnalyzedInvoicesCount(): number {
    return this.invoices().filter(inv => inv.marketAnalysis).length;
  }

  getHighMarginInvoicesCount(): number {
    return this.invoices().filter(inv => 
      inv.profitMargin && inv.profitMargin > 60
    ).length;
  }
}