export default function Marquee({text}:{text:string}){return <div className="marquee" aria-hidden="true"><span>{text} · {text} · {text} · </span></div>}
