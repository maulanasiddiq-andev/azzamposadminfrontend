import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../core/services/auth-service';
import { NavItem } from './navbar.model';
import { NavigationService } from '../../core/services/navigation-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'closeAll()',
  },
})
export class Navbar {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly navigation = inject(NavigationService);

  // ---- customise per layout
  readonly items = input<NavItem[]>([]);
  readonly brandName = input('Azzam POS');
  readonly brandIcon = input('ri-store-2-fill');
  readonly brandLink = input('/home');
  /** Second line under the user's name, e.g. tenant name or role */
  readonly userSubtitle = input('');
  /** Extra links in the user dropdown, above "Log out" */
  readonly profileLinks = input<NavItem[]>([]);

  // ---- state
  /** 'user' or a menu label; only one dropdown is open at a time */
  readonly openMenu = signal<string | null>(null);
  readonly mobileOpen = signal(false);

  readonly fullName = this.auth.getFullName || 'User';
  readonly initials = this.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

  readonly visibleItems = computed(() => this.allowed(this.items()));

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.closeAll());
  }

  toggle(menu: string) {
    this.openMenu.update((current) => (current === menu ? null : menu));
  }

  toggleMobile() {
    this.openMenu.set(null);
    this.mobileOpen.update((open) => !open);
  }

  closeAll() {
    this.openMenu.set(null);
    this.mobileOpen.set(false);
  }

  onDocumentClick(event: Event) {
    if (!this.host.nativeElement.contains(event.target as Node)) this.closeAll();
  }

  logout() {
    this.closeAll();
    this.navigation.clear();
    this.auth.logout(); // clears the token and goes to /login
  }

  private allowed(items: NavItem[]): NavItem[] {
    return items
      .filter((item) => this.auth.isAuthorized('Permission', item.permissions ?? null))
      .map((item) => (item.children ? { ...item, children: this.allowed(item.children) } : item))
      .filter((item) => !item.children || item.children.length > 0);
  }
}