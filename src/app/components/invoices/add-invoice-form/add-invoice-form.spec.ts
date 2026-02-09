import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddInvoiceForm } from './add-invoice-form';

describe('AddInvoiceForm', () => {
  let component: AddInvoiceForm;
  let fixture: ComponentFixture<AddInvoiceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddInvoiceForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddInvoiceForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
