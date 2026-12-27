import {notFound} from 'next/navigation';
import {NextIntlClientProvider} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {localeOf,tr} from '@/lib/catalog';
import {getCompany} from '@/lib/company';
import {AcademyHeader} from '@/components/academy-chrome';
import {AcademyFooter} from '@/components/academy-footer';
import {AcademyMotion} from '@/components/academy-motion';
import '@fontsource-variable/readex-pro';
import './finbill-interior.css';
import './cyverix-public.css';
import './sentrixa-public.css';
import './syntra-public.css';
import './fyno-public.css';
import './academy.css';

export default async function Layout({params,children}:{params:Promise<{locale:string}>;children:React.ReactNode}){
  const l=localeOf((await params).locale);
  if(!l)notFound();
  setRequestLocale(l);
  const company=await getCompany();
  return <NextIntlClientProvider locale={l} messages={{}}><a className="skip" href="#main">{tr(l,'انتقل إلى المحتوى','Skip to content')}</a><div className="cy-public academy-site"><AcademyHeader locale={l} company={company}/><main id="main" className="wsg-public-main">{children}</main><AcademyFooter locale={l}/><AcademyMotion/></div></NextIntlClientProvider>;
}
