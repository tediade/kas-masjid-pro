import { Routes, Route } from 'react-router-dom';
import BerandaPage from './pages/BerandaPage.jsx';
import PersetujuanDkmPage from './pages/PersetujuanDkmPage.jsx';
import RingkasanDkmPage from './pages/RingkasanDkmPage.jsx';
import AuditLogPage from './pages/AuditLogPage.jsx';
import TerbitkanLpjPage from './pages/TerbitkanLpjPage.jsx';
import CatatanTransaksiPage from './pages/CatatanTransaksiPage.jsx';
import FormDonasiPage from './pages/FormDonasiPage.jsx';
import InventarisPage from './pages/InventarisPage.jsx';
import LaporanEksporPage from './pages/LaporanEksporPage.jsx';
import PanelBendaharaPage from './pages/PanelBendaharaPage.jsx';
import PanelSuperAdminPage from './pages/PanelSuperAdminPage.jsx';
import ProfilPage from './pages/ProfilPage.jsx';
import TagihanRutinPage from './pages/TagihanRutinPage.jsx';
import TransparansiPage from './pages/TransparansiPage.jsx';
import LoginPage from './pages/LoginPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BerandaPage />} />
      <Route path="/dkm" element={<RingkasanDkmPage />} />
      <Route path="/dkm/persetujuan" element={<PersetujuanDkmPage />} />
      <Route path="/dkm/audit-log" element={<AuditLogPage />} />
      <Route path="/dkm/terbitkan-lpj" element={<TerbitkanLpjPage />} />
      <Route path="/bendahara" element={<PanelBendaharaPage />} />
      <Route path="/bendahara/catat-transaksi" element={<CatatanTransaksiPage />} />
      <Route path="/bendahara/inventaris" element={<InventarisPage />} />
      <Route path="/bendahara/tagihan-rutin" element={<TagihanRutinPage />} />
      <Route path="/bendahara/laporan-ekspor" element={<LaporanEksporPage />} />
      <Route path="/donasi" element={<FormDonasiPage />} />
      <Route path="/transparansi" element={<TransparansiPage />} />
      <Route path="/super-admin" element={<PanelSuperAdminPage />} />
      <Route path="/profil" element={<ProfilPage />} />
      <Route path="/login-pengurus" element={<LoginPage />} />
    </Routes>
  );
}
