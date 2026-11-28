import {ArrowUpRight} from 'lucide-react';import Link from 'next/link'
export default function ArrowLink({href,label}:{href:string;label:string}){return <Link className="arrow-link" href={href}>{label}<ArrowUpRight size={17}/></Link>}
