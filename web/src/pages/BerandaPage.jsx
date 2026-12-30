import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import KasProgram from '../components/KasProgram.jsx';
import Agenda from '../components/Agenda.jsx';
import LayananCepat from '../components/LayananCepat.jsx';
import Footer from '../components/Footer.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { useProfilConfig } from '../hooks/useProfilConfig.js';

export default function BerandaPage() {
  const profile = useProfilConfig();

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <Navbar mosqueName={profile.mosqueName} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop pt-lg md:pt-xl pb-12 flex flex-col gap-2xl">
        <Hero profile={profile} />
        <KasProgram />
        <Agenda />
        <LayananCepat />
      </main>

      <Footer mosqueName={profile.mosqueName} address={profile.address} />
      <BottomNav />
    </div>
  );
}
