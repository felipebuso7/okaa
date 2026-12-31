import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

const editorial = Newsreader({ subsets:["latin"], variable:"--font-editorial", weight:"400", style:["normal","italic"], display:"swap" });
const sans = Inter({ subsets:["latin"], variable:"--font-sans", display:"swap" });

export const metadata: Metadata = {
  metadataBase:new URL(site.url),
  title:{default:"OKA Engenharia | Projetos, BIM e desenvolvimento",template:"%s | OKA Engenharia"},
  description:"OKA Engenharia: projetos, BIM, gestão de obras e desenvolvimento imobiliário, com uma visão integrada de engenharia e tecnologia.",
  alternates:{canonical:site.url},
  openGraph:{ title:"OKA Engenharia",description:"Engenharia, BIM e desenvolvimento imobiliário. Conheça nossas frentes e nossa abordagem.",type:"website",locale:"pt_BR",url:site.url,siteName:site.name,images:[{url:"/logo-oka-brand.png",width:1916,height:821,alt:site.name}] },
  robots:{index:true,follow:true},
  icons:{icon:"/favicon-oka.png",apple:"/favicon-oka.png"},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  const organization = { "@context":"https://schema.org","@type":"Organization",name:site.name,url:site.url,logo:`${site.url}/logo-oka-brand.png`,email:site.email,telephone:"+5511982559062" };
  return <html lang="pt-BR"><body className={`${editorial.variable} ${sans.variable}`}>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <Header/><main id="conteudo" tabIndex={-1}>{children}</main><Footer/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,"\\u003c")}}/>
  </body></html>;
}
