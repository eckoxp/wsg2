import {content,tr,type Locale,type Item} from './catalog';
import {formatArticle,formatServiceBody} from './article-format';
import {getManagedNews,getManagedServices,getManagedPage,getManagedNewsDetail,type LocalizedContent} from './server/public-content';
export type Entry={slug:string;title:string;summary:string;body:string;image:string;date:string|null;category:string;categoryName:string;catalog:boolean;featured:boolean;html:boolean;gallery:string[];alternateSlug?:string;seoTitle?:string;seoDescription?:string;socialImage?:string};
const regionalImages:Record<string,string>={
  'facility-guarding':'saudi-facility','event-security':'saudi-event','digital-security':'saudi-operations','advanced-surveillance':'saudi-operations','k9':'saudi-k9','security-investigations':'saudi-operations','risk-consulting':'saudi-operations','biometric-security':'saudi-operations','digital-security-services':'saudi-operations','about':'saudi-facility',
};
function regionalImage(src:string,slug:string){
  if(slug==='biometric-security'&&src==='/source/biometric-security.webp')return '/source/wsg-biometric-security-poster.webp';
  const regional=regionalImages[slug];
  if(!regional||!src||!/^\/source\/(hero|digital-security|advanced-surveillance|k9|biometric-security|digital-security-services)\.webp$/.test(src))return src;
  return '/source/syntra-saudi/'+regional+'.webp';
}
const slugify=(x:string)=>x.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function local(x:Item,l:Locale,kind:'services'|'news',i:number):Entry{
  const formatted=kind==='news'?formatArticle(x.slug,x.body[l]):formatServiceBody(x.slug,x.body[l]);
  return {slug:x.slug,title:x.title[l],summary:x.summary[l],body:formatted??x.body[l],image:regionalImage(x.image,x.slug),date:x.date||null,catalog:x.catalog!==false,
    category:slugify(x.category?.slug||'insights'),categoryName:x.category?.title[l]||tr(l,'رؤى ومعرفة','Insights'),
    featured:x.featured??(kind==='news'&&i===0),html:Boolean(formatted),gallery:x.gallery||[]};
}
function managed(x:LocalizedContent,l:Locale):Entry{
  return {slug:x.slug,title:x.title,summary:x.summary,body:x.body,image:regionalImage(x.cover||'',x.sourceKey||x.alternateSlug||x.slug),date:x.publishedAt?.toISOString()||null,catalog:!content.services.some(s=>s.catalog===false&&(s.slug===x.sourceKey||s.slug===x.slug||s.slug===x.alternateSlug)),
    category:x.category?.slug||'insights',categoryName:x.category?.title||tr(l,'رؤى ومعرفة','Insights'),featured:x.featured,html:true,gallery:x.gallery,
    alternateSlug:x.alternateSlug||undefined,seoTitle:x.seoTitle||undefined,seoDescription:x.seoDescription||undefined,socialImage:x.socialImage||undefined};
}
export async function listEntries(l:Locale,kind:'services'|'news'){
  const db=kind==='services'?await getManagedServices(l):await getManagedNews(l);
  return db!==null?db.map(x=>managed(x,l)):content[kind].map((x,i)=>local(x,l,kind,i));
}
export async function getEntry(l:Locale,kind:'services'|'news',slug:string,previewId?:string){
  if(previewId&&kind==='news'){const draft=await getManagedNewsDetail(l,slug,previewId);return draft?managed(draft,l):undefined;}
  return (await listEntries(l,kind)).find(x=>x.slug===slug);
}
export async function pageData(l:Locale,slug:string){
  const original=content.pages.find(x=>x.slug===slug);
  const db=await getManagedPage(l,slug);
  if(!original&&!db)return null;
  return {title:db?.title||original?.title[l]||'',heading:original?.heading?.[l]||'',intro:db?.summary||original?.intro?.[l]||'',body:db?.body||'',
    image:regionalImage(db?.cover||original?.image||'',slug),sections:original?.sections||[],seoTitle:db?.seoTitle||undefined,seoDescription:db?.seoDescription||undefined};
}
