'use client';

import {useState,type ReactNode} from 'react';
import Image from 'next/image';
import {ArrowUp,ChevronDown} from 'lucide-react';

type Panel={id:string;label:string;content:ReactNode};
export function CompanyPanels({panels,label}:{panels:Panel[];label:string}){
  const [selected,setSelected]=useState(0);
  return <div className="fy-company-panels" aria-label={label}>
    <div className="fy-company-panel-photo" aria-hidden="true">
      <Image src="/source/syntra-saudi/saudi-event.webp" alt="" fill sizes="(max-width:760px) 100vw, 55vw"/>
    </div>
    <div className="fy-company-panel-list">
      {panels.map((panel,index)=>{
        const active=selected===index;
        return <article className={'fy-company-panel'+(active?' is-active':'')} key={panel.id}>
          <button type="button" className="fy-company-panel-tab" id={panel.id+'-tab'} aria-expanded={active} aria-controls={panel.id+'-body'} onClick={()=>setSelected(index)}>
            <span>{panel.label}</span><ArrowUp className="fy-company-tab-arrow" size={24} aria-hidden="true"/><ChevronDown className="fy-company-mobile-arrow" size={20} aria-hidden="true"/>
          </button>
          <div className="fy-company-panel-body" id={panel.id+'-body'} role="region" aria-labelledby={panel.id+'-tab'} hidden={!active}>
            <div className="fy-company-panel-inner">{panel.content}</div>
          </div>
        </article>;
      })}
    </div>
  </div>;
}
