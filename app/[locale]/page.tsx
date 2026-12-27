import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Cctv,UsersRound,ShieldCheck,Fingerprint,ArrowUpRight,Search,ClipboardCheck} from 'lucide-react';
import {localeOf,pathFor,tr} from '@/lib/catalog';
import {getCompany} from '@/lib/company';
import {listEntries,pageData} from '@/lib/public-data';
import {JsonLd,organization,seo} from '@/lib/seo';
import {AcademyCarousel,AcademyHero} from '@/components/academy-carousel';
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const l=localeOf((await params).locale);if(!l)return {};const c=await getCompany();return seo(l,'',c.name[l]+' | '+c.tagline[l],c.description?.[l]||c.tagline[l]);}
export default async function Home({params}:Props){
 const l=localeOf((await params).locale);if(!l)notFound();
 const tx=(ar:string,en:string)=>tr(l,ar,en);
 const [about,services,news,c]=await Promise.all([pageData(l,'about'),listEntries(l,'services'),listEntries(l,'news'),getCompany()]);
 const ordered=['facility-guarding','event-security','digital-security','advanced-surveillance','k9','security-investigations','risk-consulting'];
 const sorted=[...services].sort((a,b)=>ordered.indexOf(a.slug)-ordered.indexOf(b.slug));
 const primaryIds=['facility-guarding','digital-security','k9'];
 const cards=primaryIds.flatMap(id=>{const entry=sorted.find(s=>s.slug===id||s.alternateSlug===id);return entry?[{...entry,href:pathFor(l,'services/'+entry.slug)}]:[];});
 const media=news.map(s=>({...s,href:pathFor(l,'news/'+s.slug)}));
 const tech= ['digital-security','advanced-surveillance'].flatMap(id=>{const entry=services.find(s=>s.slug===id||s.alternateSlug===id);return entry?[{id,title:entry.title,summary:entry.summary,href:pathFor(l,'services/'+entry.slug)}]:[];});
 const biometric=news.find(n=>n.slug==='biometric-security'||n.alternateSlug==='biometric-security');
 if(biometric)tech.push({id:'biometric',title:tx('أنظمة البصمة','Biometric systems'),summary:biometric.summary,href:pathFor(l,'news/'+biometric.slug)});
 const supportIds=['advanced-surveillance','event-security','security-investigations','risk-consulting'];
 const support=supportIds.flatMap(id=>{const entry=sorted.find(s=>s.slug===id||s.alternateSlug===id);return entry?[{...entry,href:pathFor(l,'services/'+entry.slug),Icon:({'advanced-surveillance':Cctv,'event-security':UsersRound,'security-investigations':Search,'risk-consulting':ClipboardCheck})[id as 'advanced-surveillance'|'event-security'|'security-investigations'|'risk-consulting']}]:[];});
 return <div className="academy-home"><JsonLd data={organization(l,c)}/>
   <AcademyHero locale={l}/>
   <section className="academy-about academy-pattern"><div className="academy-wrap"><h2>{tx('عن حراسات الوطن','About Alwatan Guards')}</h2><p>{about?.intro||c.description?.[l]}</p><Link href={pathFor(l,'about')} className="academy-button">{tx('اعرف المزيد','Learn More')}</Link></div></section>
   <section id="services" className="academy-section academy-services academy-grid-pattern"><div className="academy-wrap"><h2>{tx('خدماتنا','Our Services')}</h2><AcademyCarousel locale={l} items={cards}/></div></section>
   {tech.length>0&&<section id="technologies" className="fy-section fy-expertise academy-tech" aria-labelledby="fy-tech-heading">
      <header className="fy-head"><span className="fy-pill">{tx('التقنيات','Expertise')}</span><h2 id="fy-tech-heading">{tx('تقنيات تدعم الحماية','Technology that supports protection')}</h2><p>{tx('نعتمد على التقنيات والأنظمة الذكية لرفع كفاءة العمليات الأمنية وتقديم حلول أكثر أماناً وفعالية.','We use smart systems and technology to improve security operations and deliver safer, more effective solutions.')}</p></header>
      <div className="fy-container fy-stack">{tech.map((item,i)=>{const Icon=item.id==='digital-security'?ShieldCheck:item.id==='biometric'?Fingerprint:Cctv;return <article className="fy-stack-card" key={item.id}>
        <div className="fy-stack-copy"><span className="fy-index" aria-hidden="true" dir="ltr">{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.summary}</p><Link className="fy-detail" href={item.href} aria-label={tx('تعرف على المزيد: ','Learn more: ')+item.title}><ArrowUpRight size={24} strokeWidth={1.8} aria-hidden="true"/></Link></div>
        <div className="fy-stack-art fy-tech-icon-art" aria-hidden="true"><Icon size={118} strokeWidth={1.3}/></div>
      </article>})}</div>
   </section>}
   <section id="news" className="academy-section academy-news academy-pattern"><div className="academy-wrap"><header className="academy-news-header"><h2>{tx('أحدث الأخبار والرؤى الأمنية','Latest News & Security Insights')}</h2><Link className="academy-news-all" href={pathFor(l,'news')}>{tx('جميع الأخبار','All news')}</Link></header><AcademyCarousel locale={l} variant="media" items={media}/></div></section>
   <section id="support-services" className="academy-statband academy-grid-pattern"><div className="academy-wrap academy-protection"><header className="academy-protection-intro"><h2>{tx('الخدمات المساندة','Support Services')}</h2><p>{tx('خدمات متخصصة تدعم العمليات الأمنية وتعزز حماية المنشآت والأفراد والأصول.','Specialised services that support security operations and enhance protection of facilities, people and assets.')}</p><Link href={pathFor(l,'services')} className="academy-protection-link">{tx('جميع الخدمات','All services')} <span aria-hidden="true">↗</span></Link></header><div className="academy-statgrid">{support.map(({Icon,title,summary,href},i)=><Link className="academy-stat" key={href} href={href}><Icon size={34} strokeWidth={1.35}/><div><strong>{title}</strong><span>{summary}</span></div><small aria-hidden="true" dir="ltr">{String(i+1).padStart(2,'0')}</small></Link>)}</div></div></section>
   <section className="academy-cta" style={{backgroundImage:'linear-gradient(90deg,rgba(255,255,255,.89),rgba(255,255,255,.83)),url(/source/syntra-saudi/saudi-facility.webp)'}}><div className="academy-wrap"><h2>{tx('حلول أمنية متكاملة','Integrated Security Solutions')}</h2><p>{c.description?.[l]}</p><Link href={pathFor(l,'services')} className="academy-button">{tx('استكشف خدماتنا','Explore Our Services')}</Link></div></section>
 </div>;
}
