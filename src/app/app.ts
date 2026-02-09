import { reqHandler } from './../server';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Invoices } from './components/invoices/invoices';
import { LayoutShell } from './layout-shell/layout-shell';
import { Test } from './test/test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Invoices, LayoutShell, Test],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('InvoiceAI Pro');
  handleTestEvent(childMessage: string) {
    console.log('Received event from Test component:', childMessage);
  }
}
