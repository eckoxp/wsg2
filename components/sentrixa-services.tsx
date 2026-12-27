import Link from 'next/link';
import {ArrowUpRight,ShieldCheck,Building2,LockKeyhole,Cctv,PawPrint,CalendarDays,Search,ClipboardCheck} from 'lucide-react';
import {pathFor,tr,type Locale} from '@/lib/catalog';
import type {Entry} from '@/lib/public-data';

const icons={
  'facility-guarding':Building2,
  'digital-security':LockKeyhole,
  'advanced-surveillance':Cctv,
  'k9':PawPrint,
  'event-security':CalendarDays,
  'security-investigations':Search,
  'risk-consulting':ClipboardCheck,
} as const;

export function SentrixaServices({entries,locale:l}:{entries:Entry[];locale:Locale}){
  return <div className="fy-container fy-service-directory">
    {entries.map(entry=>{const Icon=icons[entry.slug as keyof typeof icons]||icons[entry.alternateSlug as keyof typeof icons]||ShieldCheck;
      return <Link className="fy-directory-card" key={entry.slug} href={pathFor(l,'services/'+entry.slug)}>
        <span className="fy-directory-icon" aria-hidden="true"><Icon size={28} strokeWidth={1.7}/></span>
        <h2>{entry.title}</h2>
        <p>{entry.summary}</p>
        <span className="fy-directory-link">{tr(l,'اكتشف المزيد','Learn more')}<ArrowUpRight size={16} aria-hidden="true"/></span>
      </Link>;
    })}
  </div>;
}
