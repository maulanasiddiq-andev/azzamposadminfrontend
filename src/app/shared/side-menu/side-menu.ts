import { Component, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { NavItem } from '../navbar/navbar.model';

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
})
export class SideMenu {
  private readonly router = inject(Router);

  readonly items = input<NavItem[]>([]);
  readonly title = input('Menu');

  readonly mobileOpen = signal(false);
  /** undefined: follow the current page; null: all closed */
  private readonly openGroup = signal<string | null | undefined>(undefined);

  private readonly navigation$ = this.router.events.pipe(
    filter((event) => event instanceof NavigationEnd),
  );
  private readonly url = toSignal(this.navigation$.pipe(map(() => this.router.url)), {
    initialValue: this.router.url,
  });

  constructor() {
    this.navigation$.pipe(takeUntilDestroyed()).subscribe(() => {
      this.mobileOpen.set(false);
      this.openGroup.set(undefined);
    });
  }

  // only one group can be open at a time
  isOpen(group: NavItem): boolean {
    const open = this.openGroup();
    if (open !== undefined) return open === group.label;
    return !!group.children?.some((child) => this.url().includes(`/${child.link}`));
  }

  toggle(group: NavItem) {
    this.openGroup.set(this.isOpen(group) ? null : group.label);
  }
}