import {notFound} from 'next/navigation';
import {content,localeOf,tr} from '@/lib/catalog';
import {listEntries} from '@/lib/public-data';
import {seo} from '@/lib/seo';
import {Callout,EditorialHero} from '@/components/editorial';
import {SentrixaServices} from '@/components/sentrixa-services';
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){
  const l=localeOf((await params).locale);if(!l)return {};
  return seo(l,'services',tr(l,'الخدمات والحلول الأمنية','Security services & solutions'),content.company.tagline[l]);
}
export default async function Services({params}:Props){
  const l=localeOf((await params).locale);if(!l)notFound();
  const entries=await listEntries(l,'services');
  const title=tr(l,'الخدمات والحلول الأمنية','Security services & solutions');
  return <div className="sx-services-page">
    <EditorialHero locale={l} variant="compact" title={title}
      intro={tr(l,'الحراسات الأمنية والخدمات المساندة والتقنيات التي تدعم حماية المنشآت والأصول.','Protective guarding, support services and technology for facilities and assets.')}
      items={[{title,path:'services'}]}/>
    {entries.length>0&&<SentrixaServices entries={entries} locale={l}/>}
    {!entries.length&&<p className="sx-container empty-state">{tr(l,'لا توجد خدمات معروضة حالياً.','No services are currently listed.')}</p>}
    <div className="sx-container sx-service-cta"><Callout locale={l}/></div>
  </div>;
}
