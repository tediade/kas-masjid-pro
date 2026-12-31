export const INITIAL_BILLS = [
  { id: 1, name: 'Tagihan Listrik PLN Masjid', category: 'Utilitas', due: '31 Des 2026', amount: 1150000, paid: false },
  { id: 2, name: 'Air PDAM & Tempat Wudhu', category: 'Utilitas', due: '31 Des 2026', amount: 450000, paid: false },
  { id: 3, name: 'Honor Marbot & Kebersihan', category: 'SDM Masjid', due: '01 Jan 2027', amount: 1350000, paid: false },
  { id: 4, name: 'Internet Fiber & Audio Streaming', category: 'Operasional', due: '20 Des 2026', amount: 400000, paid: true },
  { id: 5, name: 'Honor Imam Rawatib & Muadzin', category: 'SDM Masjid', due: '25 Des 2026', amount: 2500000, paid: true },
];

export const BILL_KPI = {
  estimate: 'Rp5.850.000',
  estimateDetail: '5 pos kewajiban rutin',
};

export function formatRupiahTagihan(amount) {
  return 'Rp' + amount.toLocaleString('id-ID');
}
