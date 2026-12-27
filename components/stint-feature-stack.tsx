import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight,ShieldCheck} from 'lucide-react';
import {pathFor,tr,type Locale} from '@/lib/catalog';
import type {Entry} from '@/lib/public-data';

export function StintFeatureStack({entries,locale:l}:{entries:Entry[];locale:Locale}){
  return <div className="sf-container sf-stack">
    {entries.map((entry,i)=><article className={'sf-feature-card'+(i%2?' sf-feature-reverse':'')} key={entry.slug}>
      <div className="sf-feature-copy">
        <div>
          <h2>{entry.title}</h2>
          <p>{entry.summary}</p>
          <Link className="sf-feature-link" href={pathFor(l,'services/'+entry.slug)}>{tr(l,'اكتشف المزيد','Learn more')}<ArrowUpRight size={18}/></Link>
        </div>
        <span className="sf-feature-number" dir="ltr" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
      </div>
      <div className="sf-feature-image">
        <div className="sf-image-inset">
          {entry.image?<Image src={entry.image} alt="" fill sizes="(max-width:760px) 90vw, 540px" priority={i===0}/>:<ShieldCheck size={68} aria-hidden="true"/>}
        </div>
        <div className="sf-image-mark" aria-hidden="true"><ShieldCheck size={19}/></div>
      </div>
    </article>)}
  </div>;
}
