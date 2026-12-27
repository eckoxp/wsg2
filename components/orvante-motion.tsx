'use client';
import {useEffect} from 'react';

export function OrvanteMotion(){
  useEffect(()=>{
    const hero=document.querySelector<HTMLElement>('.orv-hero');
    const statement=document.querySelector<HTMLElement>('[data-orv-statement]');
    if(!hero||!statement)return;
    const words=[...statement.querySelectorAll<HTMLElement>('.orv-word')];
    const drift=hero.querySelector<HTMLElement>('.orv-photo-drift');
    const counter=hero.querySelector<HTMLElement>('[data-orv-count]');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const count=Number(counter?.dataset.orvCount||0);
    let frame=0,counterFrame=0,start=0,played=false;
    const clamp=(v:number)=>Math.max(0,Math.min(1,v));
    const paint=()=>{
      frame=0;
      const viewport=window.innerHeight;
      const rect=statement.getBoundingClientRect();
      const progress=clamp((viewport*.88-rect.top)/(viewport*.63+rect.height*.24));
      const soft=progress*(words.length+3);
      words.forEach((word,index)=>word.style.setProperty('--fill',String(clamp((soft-index)/3))));
      if(drift){
        const offset=Math.max(0,-hero.getBoundingClientRect().top)*.10;
        drift.style.setProperty('--drift',Math.min(78,offset)+'px');
      }
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
    const tally=(time:number)=>{
      if(!start)start=time;
      const t=clamp((time-start)/1100);
      if(counter)counter.textContent=String(Math.round(count*(1-(1-t)**3))).padStart(2,'0');
      if(t<1)counterFrame=requestAnimationFrame(tally);
    };
    const sync=()=>{
      cancelAnimationFrame(frame);frame=0;cancelAnimationFrame(counterFrame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      if(reduced.matches){
        words.forEach(word=>word.style.removeProperty('--fill'));
        drift?.style.removeProperty('--drift');
        if(counter)counter.textContent=String(count).padStart(2,'0');
        return;
      }
      window.addEventListener('scroll',schedule,{passive:true});
      window.addEventListener('resize',schedule,{passive:true});
      schedule();
      if(!played&&counter){played=true;counterFrame=requestAnimationFrame(tally);}
      else if(counter)counter.textContent=String(count).padStart(2,'0');
    };
    sync();reduced.addEventListener('change',sync);
    return()=>{reduced.removeEventListener('change',sync);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);cancelAnimationFrame(counterFrame);};
  },[]);
  return null;
}
