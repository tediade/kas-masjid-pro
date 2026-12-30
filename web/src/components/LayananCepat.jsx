import { QrCode, FileSpreadsheet, Users, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LINKS } from '../data.js';

const SERVICES = [
  {
    id: 'infaq',
    href: LINKS.donasi,
    icon: QrCode,
    iconWrap: 'bg-primary-container text-primary',
    title: 'Infaq & QRIS Online',
    desc: 'Salurkan infaq dan lacak status verifikasi.',
  },
  {
    id: 'mutasi',
    href: LINKS.transparansi,
    icon: FileSpreadsheet,
    iconWrap: 'bg-primary-container text-primary',
    title: 'Mutasi & Nota Kas',
    desc: 'Periksa arus kas masuk, keluar, dan bukti nota.',
  },
  {
    id: 'profil',
    href: LINKS.profil,
    icon: Users,
    iconWrap: 'bg-secondary-container text-on-secondary-container',
    title: 'Profil & Pengurus DKM',
    desc: 'Lihat visi misi, fasilitas, dan bagan pengurus.',
  },
  {
    id: 'portal',
    href: LINKS.dkmPersetujuan,
    icon: ShieldCheck,
    iconWrap: 'bg-surface-subtle text-on-surface-body',
    title: 'Portal Pengurus',
    desc: 'Login Bendahara, Ketua DKM, atau Super Admin.',
  },
];

export default function LayananCepat() {
  return (
    <section aria-labelledby="layanan-title" className="flex flex-col gap-md">
      <h2 id="layanan-title" className="font-headline text-headline-md text-on-surface">
        Akses Cepat Layanan Masjid
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          const isInternal = service.href.startsWith('/');
          const Tag = isInternal ? Link : 'a';
          const navProps = isInternal ? { to: service.href } : { href: service.href };
          return (
            <Tag
              key={service.id}
              {...navProps}
              className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-sm hover:border-primary transition-colors duration-state-change"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${service.iconWrap}`}>
                <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-md text-on-surface">{service.title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted">{service.desc}</p>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}
