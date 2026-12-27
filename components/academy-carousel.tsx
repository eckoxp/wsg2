'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ChevronLeft,ChevronRight,Building2,UsersRound,LockKeyhole,Cctv,PawPrint,Search,ClipboardCheck,ShieldCheck,ArrowUpLeft,ArrowLeft,ArrowRight} from 'lucide-react';
import {pathFor,tr,type Locale} from '@/lib/catalog';

function Dots({count,index,onChange,locale:l}:{count:number;index:number;onChange:(n:number)=>void;locale:Locale}){return <div className="academy-dots">{Array.from({length:count},(_,i)=><button key={i} className={index===i?'active':''} onClick={()=>onChange(i)} aria-label={tr(l,'عرض الشريحة ','Show slide ')+(i+1)} aria-current={index===i?'true':undefined}/>)}</div>;}
function Arrows({locale:l,prev,next}:{locale:Locale;prev:()=>void;next:()=>void}){return <div className="academy-arrows"><button type="button" aria-label={tr(l,'السابق','Previous')} onClick={prev}>{l==='ar'?<ChevronRight/>:<ChevronLeft/>}</button><button type="button" aria-label={tr(l,'التالي','Next')} onClick={next}>{l==='ar'?<ChevronLeft/>:<ChevronRight/>}</button></div>;}
export function AcademyHero({locale:l}:{locale:Locale}){return <section className="academy-hero" aria-label={tr(l,'فيديو حراسات الوطن','Alwatan Guards video')}>
  <video src="/source/wsg-hero-background.mp4" poster="/source/wsg-hero-background.jpg" autoPlay loop muted playsInline preload="auto" aria-label={tr(l,'فيديو تعريفي','Introduction video')}/>
  <div className="academy-hero-copy"><div className="academy-wrap">
    <h1><span className="academy-hero-line">{tr(l,'حلول أمنية متكاملة','Integrated security solutions')}</span><span className="academy-hero-line">{tr(l,'لحماية ما يهمك','to protect what matters')}</span></h1>
    <p>{tr(l,'حلول أمنية متخصصة لحماية المنشآت والأفراد والأصول، تجمع بين فرق الحراسة المدربة وتقنيات المراقبة والأمن الرقمي.','Specialised security solutions for facilities, people and assets, combining trained guarding teams with surveillance technology and digital security.')}</p>
    <div className="academy-hero-actions"><Link className="academy-hero-primary" href={pathFor(l,'contact')}>{tr(l,'اطلب الخدمة','Request a service')}</Link><a className="academy-hero-secondary" href="#services">{tr(l,'اكتشف خدماتنا','Explore our services')}</a></div>
  </div></div>
</section>}
type Card={title:string;summary:string;image:string;href:string};
function ServiceIcon({item}:{item:Card}){const slug=item.href.split('/').pop();const Icon=({'facility-guarding':Building2,'event-security':UsersRound,'digital-security':LockKeyhole,'advanced-surveillance':Cctv,'k9':PawPrint,'security-investigations':Search,'risk-consulting':ClipboardCheck} as Record<string,typeof ShieldCheck>)[slug||'']||ShieldCheck;return <span className="academy-service-icon" aria-hidden="true"><Icon size={56} strokeWidth={1.35}/></span>;}

export function AcademyCarousel({locale:l,items,variant='cards'}:{locale:Locale;items:Card[];variant?:'cards'|'media'}){
 const [width,setWidth]=useState(3),[index,setIndex]=useState(0);
 useEffect(()=>{const update=()=>{setWidth(innerWidth<=700?1:innerWidth<=1050?2:variant==='media'?2:3);setIndex(0);};update();window.addEventListener('resize',update);return()=>window.removeEventListener('resize',update)},[variant]);
 const count=Math.max(1,Math.ceil(items.length/width)),page=Math.min(index,count-1);
 const gesture=useRef<{x:number;y:number;id:number}|null>(null), suppressClick=useRef(0), moved=useRef(false);
 const go=(delta:number)=>setIndex((page+count+delta)%count);
 if(!items.length)return null;
 return <div className={'academy-carousel academy-'+variant}>
  {count>1&&<Arrows locale={l} prev={()=>go(-1)} next={()=>go(1)}/>}
  <div className="academy-card-grid" data-wsg-carousel-grid style={{'--academy-columns':Math.min(width,items.length)} as React.CSSProperties}
   onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;gesture.current={x:e.clientX,y:e.clientY,id:e.pointerId};moved.current=false;suppressClick.current=0}}
   onPointerMove={e=>{const g=gesture.current;if(!g||g.id!==e.pointerId)return;if(Math.abs(e.clientX-g.x)>10||Math.abs(e.clientY-g.y)>12)moved.current=true}}
   onPointerUp={e=>{const g=gesture.current;gesture.current=null;if(!g||g.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(moved.current||Math.abs(dx)>10||Math.abs(dy)>12)suppressClick.current=Date.now()+450;if(count>1&&Math.abs(dx)>48&&Math.abs(dx)>1.35*Math.abs(dy))go((l==='ar'?dx:-dx)>0?1:-1)}}
   onPointerCancel={()=>{gesture.current=null;if(moved.current)suppressClick.current=Date.now()+450}}
   onClickCapture={e=>{if(e.detail>0&&Date.now()<suppressClick.current){e.preventDefault();e.stopPropagation()}}}
   onDragStart={e=>{if(variant==='cards')e.preventDefault()}}>
   {items.slice(page*width,(page+1)*width).map(item=>variant==='cards'?
    <Link key={item.href} href={item.href} draggable={false} className="academy-card academy-service-card">
      <ServiceIcon item={item}/>
      <div className="academy-card-copy"><h3>{item.title}</h3><p>{item.summary}</p></div>
      <span className="academy-service-arrow" aria-hidden="true"><ArrowUpLeft size={20} strokeWidth={1.7}/></span>
    </Link>:
    <Link key={item.href} href={item.href} draggable={false} className="academy-card academy-news-article">{item.image&&<span className="academy-card-image"><img src={item.image} alt="" loading="lazy"/></span>}<div className="academy-card-copy"><h3>{item.title}</h3><p>{item.summary}</p><span className="academy-news-arrow" aria-hidden="true">{l==='ar'?<ArrowLeft size={17} strokeWidth={1.65}/>:<ArrowRight size={17} strokeWidth={1.65}/>}</span></div></Link>)}
  </div>
  {count>1&&<Dots count={count} index={page} onChange={setIndex} locale={l}/>}
 </div>;
}
