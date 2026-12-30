import { NavItem } from '../../shared/navbar/navbar.model';

export const mainMenu: NavItem[] = [
  { label: 'Home', icon: 'ri-home-5-line', link: '/home' },
  { label: 'Tenant', icon: 'ri-building-line', link: '/tenant' },
  { label: 'Subscription', icon: 'ri-vip-crown-line', link: '/subscription' },

  // Submenu example:
  // {
  //   label: 'Laporan',
  //   icon: 'ri-file-chart-line',
  //   children: [
  //     { label: 'Laporan harian', link: '/laporan/harian' },
  //     { label: 'Buku besar', link: '/laporan/buku-besar', permissions: ['BukuBesar'] },
  //   ],
  // },
];