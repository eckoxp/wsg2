import Link from 'next/link';
import Image from 'next/image';
import {Phone,Mail,MapPin} from 'lucide-react';
import {getCompany} from '@/lib/company';
import {pathFor,phoneHref,publicWordmark,tr,type Locale} from '@/lib/catalog';
export async function AcademyFooter({locale:l}:{locale:Locale}){
 const c=await getCompany();const tx=(ar:string,en:string)=>tr(l,ar,en);
 const links=[['about',tx('عن الشركة','About us')],['services',tx('خدماتنا','Services')],['news',tx('المركز الإعلامي','Media Center')],['contact',tx('تواصل معنا','Contact us')]];
 return <footer className="academy-footer"><div className="academy-wrap academy-footer-main"><div><Link href={pathFor(l)}><Image src={publicWordmark} alt={c.name[l]} width={1690} height={486} unoptimized/></Link><p>{c.tagline[l]}</p></div><nav><h3>{tx('روابط سريعة','Quick Links')}</h3>{links.map(([p,t])=><Link key={p} href={pathFor(l,p)}><i/>{t}</Link>)}</nav><div><h3>{tx('تواصل معنا','Contact us')}</h3><a href={phoneHref(c.phone)}><Phone size={17}/><bdi>{c.phone}</bdi></a><a href={'mailto:'+c.email}><Mail size={17}/><bdi>{c.email}</bdi></a><span><MapPin size={17}/>{c.address[l]}</span></div></div><div className="academy-wrap academy-footer-bottom"><span>© 2026 {c.name[l]}. {tx('جميع الحقوق محفوظة','All rights reserved.')}</span><Link href={pathFor(l,'privacy')}>{tx('سياسة الخصوصية','Privacy Policy')}</Link></div></footer>;
}
