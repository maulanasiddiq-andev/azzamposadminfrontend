import { NavItem } from '../../shared/navbar/navbar.model';

// Links are relative to /tenant/:id/admin.
// Remove `disabled: true` once a page and its route exist.
const page = (label: string, link: string): NavItem => ({ label, link });
const soon = (label: string, link: string): NavItem => ({ label, link, disabled: true });

export const adminMenu: NavItem[] = [
  {
    label: 'Pelanggan',
    icon: 'ri-group-line',
    children: [
      soon('Data Pelanggan', 'masterdata/pelanggan'),
      soon('Grup Pelanggan', 'masterdata/group-pelanggan'),
      soon('Tipe Pelanggan', 'masterdata/tipe-pelanggan'),
      soon('Tag Pelanggan', 'masterdata/tag-pelanggan'),
    ],
  },
  {
    label: 'Product',
    icon: 'ri-box-3-line',
    children: [
      soon('Produk', 'masterdata/produk'),
      soon('Jenis', 'masterdata/jenis'),
      soon('Satuan', 'masterdata/satuan'),
      soon('Merek', 'masterdata/merek'),
      soon('Gudang', 'masterdata/gudang'),
      soon('Supplier', 'masterdata/supplier'),
    ],
  },
  {
    label: 'Karyawan',
    icon: 'ri-user-star-line',
    children: [soon('Karyawan', 'masterdata/karyawan'), soon('Jabatan', 'masterdata/jabatan')],
  },
  {
    label: 'Master Data',
    icon: 'ri-database-2-line',
    children: [
      soon('Metode Pembayaran', 'masterdata/metode-pembayaran'),
      soon('Sales Channel', 'masterdata/saleschannel'),
      soon('Kurir', 'masterdata/kurir'),
      soon('Wilayah', 'masterdata/wilayah'),
    ],
  },
  {
    label: 'Management Harga',
    icon: 'ri-money-dollar-circle-line',
    children: [soon('Harga Grosir', 'managementharga/harga-grosir')],
  },
  {
    label: 'Akuntansi',
    icon: 'ri-calculator-line',
    children: [
      page('Jenis Akun', 'akuntansi/jenis-akun'),
      soon('Pajak', 'akuntansi/pajak'),
      page('Akun', 'akuntansi/akun'),
      page('Mapping Akun', 'akuntansi/mapping-akun'),
      soon('Saldo Awal Akun', 'akuntansi/saldo-awal-akun'),
    ],
  },
  {
    label: 'Identity',
    icon: 'ri-shield-user-line',
    children: [
      page('Role', 'identity/role'),
      page('User', 'identity/user'),
      soon('Tenant', 'masterdata/tenant'),
    ],
  },
];