import NextImage from 'next/image'
export default function Image({src,alt,className}:{src:string;alt:string;className?:string}){return <NextImage src={src} alt={alt} className={className} width={1600} height={2000} sizes="(max-width: 800px) 90vw, 70vw" />}
