'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {ChevronLeft,ChevronRight,Building2,UsersRound,LockKeyhole,Cctv,PawPrint,Search,ClipboardCheck,ShieldCheck} from 'lucide-react';
import {pathFor,tr,type Locale} from '@/lib/catalog';

function Dots({count,index,onChange,locale:l}:{count:number;index:number;onChange:(n:number)=>void;locale:Locale}){return <div className="academy-dots">{Array.from({length:count},(_,i)=><button key={i} className={index===i?'active':''} onClick={()=>onChange(i)} aria-label={tr(l,'عرض الشريحة ','Show slide ')+(i+1)} aria-current={index===i?'true':undefined}/>)}</div>;}
function Arrows({locale:l,prev,next}:{locale:Locale;prev:()=>void;next:()=>void}){return <div className="academy-arrows"><button type="button" aria-label={tr(l,'السابق','Previous')} onClick={prev}>{l==='ar'?<ChevronRight/>:<ChevronLeft/>}</button><button type="button" aria-label={tr(l,'التالي','Next')} onClick={next}>{l==='ar'?<ChevronLeft/>:<ChevronRight/>}</button></div>;}
export function AcademyHero({locale:l}:{locale:Locale}){return <section className="academy-hero" aria-label={tr(l,'فيديو حراسات الوطن','Alwatan Guards video')}>
  <video src="/source/wsg-hero-background.mp4" poster="/source/wsg-hero-background.jpg" autoPlay loop muted playsInline preload="auto" aria-label={tr(l,'فيديو تعريفي','Introduction video')}/>
  <div className="academy-hero-copy"><div className="academy-wrap">
    <h1>{tr(l,'حلول أمنية متكاملة','Integrated security solutions')}<br/>{tr(l,'لحماية ما يهمك','to protect what matters')}</h1>
    <p>{tr(l,'حلول أمنية متخصصة لحماية المنشآت والأفراد والأصول، تجمع بين فرق الحراسة المدربة وتقنيات المراقبة والأمن الرقمي.','Specialised security solutions for facilities, people and assets, combining trained guarding teams with surveillance technology and digital security.')}</p>
    <div className="academy-hero-actions"><Link className="academy-hero-primary" href={pathFor(l,'contact')}>{tr(l,'اطلب الخدمة','Request a service')}</Link><a className="academy-hero-secondary" href="#services">{tr(l,'اكتشف خدماتنا','Explore our services')}</a></div>
  </div></div>
</section>}
type Card={title:string;summary:string;image:string;href:string};
function ServiceIcon({item}:{item:Card}){const slug=item.href.split('/').pop();const Icon=({'facility-guarding':Building2,'event-security':UsersRound,'digital-security':LockKeyhole,'advanced-surveillance':Cctv,'k9':PawPrint,'security-investigations':Search,'risk-consulting':ClipboardCheck} as Record<string,typeof ShieldCheck>)[slug||'']||ShieldCheck;return <Link href={item.href} className="academy-service-icon" aria-label={item.title}><Icon size={56} strokeWidth={1.35} aria-hidden="true"/></Link>;}

export function AcademyCarousel({locale:l,items,variant='cards'}:{locale:Locale;items:Card[];variant?:'cards'|'media'}){
 const [width,setWidth]=useState(3),[index,setIndex]=useState(0);
 useEffect(()=>{const update=()=>{setWidth(innerWidth<=700?1:innerWidth<=1050?2:variant==='media'?2:3);setIndex(0);};update();window.addEventListener('resize',update);return()=>window.removeEventListener('resize',update)},[variant]);
 const count=Math.max(1,Math.ceil(items.length/width)),page=Math.min(index,count-1);
 if(!items.length)return null;
 return <div className={'academy-carousel academy-'+variant}><Arrows locale={l} prev={()=>setIndex((page+count-1)%count)} next={()=>setIndex((page+1)%count)}/>
  <div className="academy-card-grid" style={{'--academy-columns':Math.min(width,items.length)} as React.CSSProperties}>{items.slice(page*width,(page+1)*width).map(item=><article key={item.href} className="academy-card">{variant==='cards'?<ServiceIcon item={item}/>:item.image&&<Link className="academy-card-image" href={item.href}><img src={item.image} alt={item.title} loading="lazy"/></Link>}<div className="academy-card-copy"><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.summary}</p><Link className="academy-read" href={item.href}>{tr(l,variant==='media'?'تعرف على المزيد':'اقرأ المزيد',variant==='media'?'Learn More':'Read More')}</Link></div></article>)}</div>
  <Dots count={count} index={page} onChange={setIndex} locale={l}/>
 </div>;
}
