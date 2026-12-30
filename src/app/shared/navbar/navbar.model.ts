export interface NavItem {
  label: string;
  /** Remix Icon class, e.g. 'ri-home-5-line' */
  icon?: string;
  /** Leave out when the item only opens a submenu */
  link?: string;
  children?: NavItem[];
  /** Shown when the user has at least one of these. Leave out to show to everyone. */
  permissions?: string[];
  /** Greys the item out, for pages that are not built yet */
  disabled?: boolean;
}