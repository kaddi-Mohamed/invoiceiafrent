import { ChangeDetectionStrategy, Component, inject, output , input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Invoice } from '../../../interfaces/invoice.interface';

@Component({
  selector: 'app-add-invoice-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-invoice-form.html',
  styleUrl: './add-invoice-form.css',
})
export class AddInvoiceForm {
  readonly addInvoice = output<NewInvoice>();

  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.group({
    invoiceNumber: this.formBuilder.nonNullable.control('', Validators.required),
    customerName: this.formBuilder.nonNullable.control('', Validators.required),
    amount: this.formBuilder.nonNullable.control(0, [Validators.required, Validators.min(0.01)]),
    dueDate: this.formBuilder.nonNullable.control('', Validators.required),
    status: this.formBuilder.nonNullable.control<Invoice['status']>('pending', Validators.required),
    description: this.formBuilder.nonNullable.control('', Validators.required),
    productName: this.formBuilder.control<string | null>(null),
    costPrice: this.formBuilder.control<number | null>(null),
    profitMargin: this.formBuilder.control<number | null>(null)
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const newInvoice: NewInvoice = {
      invoiceNumber: value.invoiceNumber,
      customerName: value.customerName,
      amount: value.amount,
      dueDate: new Date(value.dueDate),
      status: value.status,
      description: value.description,
      ...(value.productName ? { productName: value.productName } : {}),
      ...(value.costPrice !== null ? { costPrice: value.costPrice } : {}),
      ...(value.profitMargin !== null ? { profitMargin: value.profitMargin } : {})
    };

    this.addInvoice.emit(newInvoice);

    this.form.reset({
      invoiceNumber: '',
      customerName: '',
      amount: 0,
      dueDate: '',
      status: 'pending',
      description: '',
      productName: null,
      costPrice: null,
      profitMargin: null
    });
  }
}

export type NewInvoice = Omit<Invoice, 'id' | 'marketAnalysis'>;
