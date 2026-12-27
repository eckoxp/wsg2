import Link from 'next/link';
import Image from 'next/image';
import {Mail,MapPin,Phone} from 'lucide-react';
import {getCompany} from '@/lib/company';
import {FooterMotion} from './footer-motion';
import {content,pathFor,phoneHref,publicWordmark,tr,type Locale} from '@/lib/catalog';
const socials=[
  {key:'facebook',ar:'فيسبوك',en:'Facebook',hosts:['facebook.com','fb.com'],glyph:'M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v7h4v-7h3l.6-4H13V9c0-.7.3-1 1-1Z'},
  {key:'linkedin',ar:'لينكدإن',en:'LinkedIn',hosts:['linkedin.com'],glyph:'M5 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3 10h4v11H3zm6 0h4v1.5c.8-1.2 2-1.9 3.7-1.9 3.5 0 4.3 2.2 4.3 5V21h-4v-5.7c0-1.4-.3-2.3-1.8-2.3-1.4 0-2.2.9-2.2 2.3V21H9z'},
  {key:'x',ar:'إكس',en:'X',hosts:['x.com','twitter.com'],glyph:'M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.2L5.4 21H2.3l7-8.1L2 3h6.4l4.4 5.7L17.7 3Zm-1.2 16.2h1.7L7.4 4.7H5.6l10.9 14.5Z'},
] as const;

function socialLink(raw:string|undefined,hosts:readonly string[]){
  if(!raw)return undefined;
  try{
    const url=new URL(raw),host=url.hostname.toLowerCase();
    if(url.protocol==='https:'&&url.pathname!=='/'&&hosts.some(h=>host===h||host.endsWith('.'+h)))return url.href;
  }catch{}
}
export async function Footer({locale:l}:{locale:Locale}){
  const c=await getCompany();
  return <footer className="site-footer fy-footer">
    <div className="fy-footer-landscape" aria-hidden="true"/><FooterMotion/>
    <div className="fy-footer-grid">
      <div className="fy-footer-identity">
        <Link className="brand" href={pathFor(l)}><Image src={publicWordmark} alt={c.name[l]} width={1690} height={486} unoptimized/></Link>
        <h2>{tr(l,'حلول أمنية متكاملة','Integrated security solutions')}</h2>
        <p>{c.tagline[l]}</p>
        <div className="fy-footer-actions">
          <a className="fy-footer-email" href={'mailto:'+c.email}><bdi>{c.email}</bdi></a>
          <Link className="fy-footer-contact" href={pathFor(l,'contact')}>{tr(l,'تواصل معنا','Contact us')}</Link>
        </div>
      </div>
      <nav aria-label={tr(l,'روابط الموقع','Site links')}><h2>{tr(l,'روابط سريعة','Quick links')}</h2><Link href={pathFor(l)}>{tr(l,'الرئيسية','Home')}</Link><Link href={pathFor(l,'about')}>{tr(l,'من نحن','About us')}</Link><Link href={pathFor(l,'services')}>{tr(l,'جميع الخدمات','All services')}</Link><Link href={pathFor(l,'news')}>{tr(l,'الأخبار','News')}</Link><Link href={pathFor(l,'contact')}>{tr(l,'تواصل معنا','Contact us')}</Link></nav>
      <nav aria-label={tr(l,'الخدمات','Services')}><h2>{tr(l,'الخدمات','Services')}</h2>{content.services.slice(0,3).map(x=><Link key={x.slug} href={pathFor(l,'services/'+x.slug)}>{x.title[l]}</Link>)}</nav>
      <div className="fy-footer-details"><h2>{tr(l,'تواصل معنا','Contact us')}</h2>
        <a href={phoneHref(c.phone)}><Phone size={15} aria-hidden="true"/><bdi>{c.phone}</bdi></a>
        <a href={'mailto:'+c.email}><Mail size={15} aria-hidden="true"/><bdi>{c.email}</bdi></a>
        <p><MapPin size={15} aria-hidden="true"/>{c.address[l]}</p>
      </div>
    </div>
    <div className="fy-footer-bottom">
      <span>© <bdi>2026</bdi> {c.name[l]} · {tr(l,'جميع الحقوق محفوظة','All rights reserved.')}</span>
      <FooterSocial locale={l} social={c.social}/>
      <div className="fy-footer-legal"><Link href={pathFor(l,'privacy')}>{tr(l,'سياسة الخصوصية','Privacy policy')}</Link><Link href={pathFor(l,'contact')}>{tr(l,'تواصل معنا','Contact us')}</Link></div>
    </div>
    <div className="fy-footer-signature fy-footer-slogan"><span>{tr(l,'حلول أمنية متكاملة','Integrated security solutions')}</span></div>
  </footer>;
}

function FooterSocial({locale:l,social}:{locale:Locale;social:Record<string,string>}){
  return <div className="footer-social" role="group" aria-label={tr(l,'مواقع التواصل الاجتماعي','Social media')}>
        {socials.map(network=>{
          const label=tr(l,network.ar,network.en);
          const url=socialLink(social[network.key],network.hosts);
          const icon=<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d={network.glyph}/></svg>;
          return url?<a key={network.key} className="footer-social-icon" href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>{icon}</a>
            :<span key={network.key} className="footer-social-icon" role="img" aria-label={label+' · '+tr(l,'الرابط غير متوفر','Link unavailable')} title={label+' · '+tr(l,'الرابط غير متوفر','Link unavailable')}>{icon}</span>;
        })}</div>;
}
