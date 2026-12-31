import { Location } from '@angular/common';
import { inject, Service } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LocalStorageService } from './local-storage-service';

const STORAGE_KEY = 'navigationHistory';
const MAX_ENTRIES = 20;
const IGNORED_PATHS = ['/login'];

@Service()
export class NavigationService {
  readonly #router = inject(Router);
  readonly #location = inject(Location);
  readonly #localStorage = inject(LocalStorageService);

  #history: string[] = this.#load();

  constructor() {
    this.#router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.#record(event.urlAfterRedirects));
  }

  /** The last page the user was on, or null */
  get lastUrl(): string | null {
    return this.#history.at(-1) ?? null;
  }

  /** Go to the previous page. `fallback` is used when there is none. */
  back(fallback: string): void {
    const state = this.#location.getState() as { navigationId?: number } | null;

    // above 1 means the browser has an earlier page of this app
    if ((state?.navigationId ?? 0) > 1) {
      this.#location.back();
      return;
    }

    // the app was reopened or reloaded: use the saved history
    this.#router.navigateByUrl(this.#history.at(-2) ?? fallback, { replaceUrl: true });
  }

  clear(): void {
    this.#history = [];
    this.#localStorage.removeItem(STORAGE_KEY);
  }

  #record(url: string) {
    if (IGNORED_PATHS.includes(url.split('?')[0])) return;

    if (url === this.#history.at(-2)) {
      this.#history.pop(); // the user went back
    } else if (url !== this.#history.at(-1)) {
      this.#history = [...this.#history, url].slice(-MAX_ENTRIES);
    }

    // written every time, because login clears localStorage
    this.#localStorage.setItem(STORAGE_KEY, JSON.stringify(this.#history));
  }

  #load(): string[] {
    try {
      const saved = JSON.parse(this.#localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }
}