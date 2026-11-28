import type {Metadata} from 'next';import './globals.css';import ScrollProgress from '@/components/ScrollProgress'
export const metadata:Metadata={title:'Uttara Karnataka Photography — Stories Worth Remembering',description:'Wedding, pre-wedding, portrait photography and films by Uttara Karnataka Photography.'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><ScrollProgress/>{children}</body></html>}
