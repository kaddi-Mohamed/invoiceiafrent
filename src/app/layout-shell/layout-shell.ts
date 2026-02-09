import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-layout-shell',
  templateUrl: './layout-shell.html',
  styleUrl: './layout-shell.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LayoutShell {
  protected readonly sidebarOpen = signal(true);

  toggleSidebar() {
    this.sidebarOpen.update((open) => !open);
  }
}
