import Image from 'next/image';
import Link from 'next/link';
import {ArrowDown,ArrowUpRight,ShieldCheck,Cctv,Fingerprint,PawPrint,Radio} from 'lucide-react';
import {pathFor,tr,type Locale,publicWordmark} from '@/lib/catalog';
import {OrvanteMotion} from './orvante-motion';

export function CyverixHero({locale:l,intro}:{locale:Locale;intro:string}){
  const tx=(ar:string,en:string)=>tr(l,ar,en);
  const lead=tx('حلول أمنية مخصّصة','Tailored protection');
  const hasLead=intro.startsWith(lead+' ');
  const chips=[[ShieldCheck,tx('الحراسات الأمنية','Security guarding')],[Cctv,tx('تقنيات المراقبة','Surveillance technology')],[Fingerprint,tx('البصمة الإلكترونية','Biometric systems')],[PawPrint,tx('الكي ناين K9','K9 security')],[Radio,tx('أمن الفعاليات','Event security')]] as const;
  return <>
    <section className="orv-hero" id="top" aria-labelledby="landing-title">
      <div className="orv-inner">
        <div className="orv-hero-photo" aria-hidden="true">
          <div className="orv-photo-drift"><Image src="/source/finbill-guard.webp" alt="" fill sizes="(max-width:760px) 100vw, 55vw" priority/></div>
          <div className="orv-brand-plate"><Image src={publicWordmark} alt="" width={220} height={87} unoptimized/><span><ShieldCheck size={27}/></span></div>
          <div className="orv-photo-caption">{tx('حماية. احتراف. ثقة.','Protection. Professionalism. Trust.')}</div>
        </div>
        <div className="orv-main-copy">
          <p className="orv-label"><span/>{tx('حراسات الوطن','ALWATAN GUARDS')}</p>
          <h1 id="landing-title">{hasLead?<><span><span>{tx('حلول أمنية','TAILORED')}</span></span><span><span>{tx('مخصّصة','PROTECTION')}</span></span></>:intro}</h1>
          {hasLead&&<p className="orv-lead">{intro.slice(lead.length).trimStart()}</p>}
          <Link className="orv-button" href={pathFor(l,'services')}>{tx('تعرف على خدماتنا','Explore our services')}<ArrowUpRight size={19}/></Link>
        </div>
        <div className="orv-side">
          <div className="orv-availability"><ShieldCheck size={18}/>{tx('حلول متكاملة','Integrated solutions')}</div>
          <div className="orv-feature-title"><small>{tx('تقنيات الحماية','PROTECTION TECHNOLOGY')}</small><strong>{tx('مراقبة متقدمة','Advanced surveillance')}</strong></div>
          <Link className="orv-feature" href={pathFor(l,'services')}>
            <Image src="/source/wsg-advanced-surveillance-poster.webp" alt="" fill sizes="(max-width:760px) 90vw, 20vw"/>
            <span className="orv-feature-arrow"><ArrowUpRight size={22}/></span>
            <span className="orv-feature-line"/>
          </Link>
        </div>
        <div className="orv-mini-grid">
          <div className="orv-mini orv-mini-count">
            <span className="orv-small-label">{tx('مجالات الحماية','AREAS OF PROTECTION')}</span>
            <strong dir="ltr" data-orv-count={chips.length}>{String(chips.length).padStart(2,'0')}</strong>
            <div className="orv-mini-icons">{chips.map(([Icon,label])=><span title={label} key={label}><Icon size={16} aria-hidden="true"/></span>)}</div>
            <Link href={pathFor(l,'services')}>{tx('خدماتنا','Our services')}<ArrowUpRight size={13}/></Link>
          </div>
          <Link className="orv-mini orv-mini-photo" href={pathFor(l,'about')}>
            <Image src="/source/wsg-guard-team.webp" alt="" fill sizes="(max-width:760px) 45vw, 16vw"/>
            <span className="orv-small-label">{tx('فرق مدرّبة','TRAINED TEAMS')}</span>
            <span className="orv-mini-link">{tx('عن الشركة','About us')}<ArrowUpRight size={15}/></span>
          </Link>
        </div>
      </div>
      <div className="orv-bar">
        <span>{tx('حراسات الوطن','ALWATAN GUARDS')}</span>
        <a href="#company">{tx('اكتشف المزيد','SCROLL DOWN')}<span><ArrowDown size={17}/></span></a>
        <span>{tx('الأمن في التفاصيل','SECURITY IN EVERY DETAIL')}</span>
      </div>
      <ul className="orv-chips" aria-label={tx('مجالات الحماية','Areas of protection')}>
        {chips.map(([Icon,label])=><li key={label}><Icon size={18} aria-hidden="true"/>{label}</li>)}
      </ul>
    </section>
    <section className="orv-manifesto" aria-label={tx('رؤيتنا للأمن','Our approach to security')}>
      <div className="orv-manifesto-label"><span/>{tx('نهجنا في الحماية','OUR APPROACH')}</div>
      <p className="orv-statement" data-orv-statement>{tx('نؤمن أن الأمن الحقيقي يبدأ بفهم الاحتياجات، ويستمر بالتخطيط الدقيق والعمل الاحترافي. نجمع بين الخبرات البشرية والتقنيات الذكية لحماية الأفراد والمنشآت والأصول.','We believe real security begins with understanding needs and continues through careful planning and professional action. We combine human expertise and smart technology to protect people, facilities and assets.').split(' ').map((word,i)=><span className="orv-word" key={i}>{word}{' '}</span>)}</p>
      <p className="orv-manifesto-sub">{tx('حلول أمنية مخصّصة، من التخطيط إلى التنفيذ.','Tailored security solutions, from planning to execution.')} <span>{tx('لحماية ما يهمّك.','Protecting what matters.')}</span></p>
    </section>
    <OrvanteMotion/>
  </>;
}
