import type {Metadata} from 'next';
import './globals.css';
import ScrollProgress from '@/components/ScrollProgress';
import CameraIntro from '@/components/CameraIntro';

export const metadata:Metadata={metadataBase:new URL('https://uttara-karnatakaphotography.vercel.app'),title:'Uttara Karnataka Photography | Wedding & Pre-Wedding Photography',description:'Wedding, pre-wedding, portrait photography and films from Uttara Karnataka Photography. Honest stories, cinematic films and photographs made to feel like you.',keywords:['Uttara Karnataka wedding photographer','Karnataka wedding photography','pre-wedding photographer Karnataka','wedding photography Karnataka'],openGraph:{title:'Uttara Karnataka Photography | Stories Worth Remembering',description:'Weddings, pre-weddings, portraits and films — photographed with an editorial eye and a human heart.',url:'https://uttara-karnatakaphotography.vercel.app',siteName:'Uttara Karnataka Photography',images:[{url:'/media/couple-1.jpg',width:1600,height:2000,alt:'Wedding photograph by Uttara Karnataka Photography'}],locale:'en_IN',type:'website'},twitter:{card:'summary_large_image',title:'Uttara Karnataka Photography',description:'Wedding, pre-wedding, portrait photography and films.',images:['/media/couple-1.jpg']}}

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body><CameraIntro onDone={()=>{}}/><ScrollProgress/>{children}</body></html>
}
