export function cn(...classes:Array<string|false|null|undefined>){return classes.filter(Boolean).join(' ')}
export function waUrl(message:string){return `https://wa.me/918660883238?text=${encodeURIComponent(message)}`}
