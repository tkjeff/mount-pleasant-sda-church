"use client";import {usePathname} from "next/navigation";import {useState} from "react";import {useSettings} from "./site-settings";
const DEF=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const s=useSettings();const path=usePathname();const [open,setOpen]=useState(false);
const links=(s.menuLinks?String(s.menuLinks).split("\n").map((l:string)=>l.split("|").map(x=>x.trim())).filter((l:any)=>l[0]&&l[1]):DEF).filter((l:any)=>l[1]!=="/center-of-hope");
const size=Number(s.navSize||14);
const btn=(active:boolean)=>"rounded-full border-2 px-6 py-2.5 font-black tracking-[.25em] text-white transition "+(active?"border-[#D8B66B] bg-[#4C2854]":"border-white/30 hover:border-[#D8B66B]");
return <nav className="relative flex items-center gap-2" style={{fontSize:size}}>
<a href="/" aria-current={path==="/"?"page":undefined} style={{color:"#ffffff"}} className={btn(path==="/")}>{String(s.homeLabel||"").trim()||"HOME"}</a>
<button type="button" onClick={()=>setOpen(!open)} className={btn(open||links.some((l:any)=>path.startsWith(l[1])))+" cursor-pointer"}>{open?"CLOSE":(String(s.menuLabel||"").trim()||"MENU")} <span className="text-[#6EE7B7]">v</span></button>
<a href="/login" className={btn(path==="/login")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mr-2 inline h-5 w-5 align-[-4px]"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>{String(s.loginLabel||"").trim()||"LOGIN"}</a>
{open&&<><div onClick={()=>setOpen(false)} className="fixed inset-0 z-[80] bg-black/30"/><div className="fixed inset-x-3 top-[92px] z-[90] max-h-[calc(100dvh-110px)] touch-pan-y overflow-y-auto overscroll-contain scroll-smooth rounded-[2rem] border border-white/35 bg-[#030A18]/90 text-white shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:w-[min(92vw,560px)] lg:right-14"><div className="sticky top-0 z-10 flex justify-end bg-[#030A18]/95 p-3 backdrop-blur"><button type="button" onClick={()=>setOpen(false)} className="cursor-pointer rounded-full border-2 border-white px-5 py-2 font-black tracking-[.2em] text-white">Close X</button></div>
<div style={{background:s.menuPanelBg||"#030A18"}} className="border-b border-white/15 px-7 py-6 text-white"><b className="serif text-3xl font-normal italic">{s.menuTitle||"Mount Pleasant SDA Church"}</b><p className="mt-1 text-[11px] font-bold uppercase tracking-[.25em] text-[#F0C48A]">{s.menuSubtitle||"Sharing Christ's Love Through Service and Fellowship"}</p></div>
<div className="grid gap-2.5 p-5 sm:grid-cols-2">{links.map((l:any)=>
<a key={l[0]+l[1]} href={l[1]} aria-current={path.startsWith(l[1])?"page":undefined} onClick={()=>setOpen(false)} className={"flex items-center justify-between rounded-2xl border px-5 py-4 font-extrabold transition "+(path.startsWith(l[1])?"border-[#6EE7B7] bg-[#6EE7B7] text-[#030A18]":"border-white/25 bg-white/10 text-white hover:border-[#6EE7B7] hover:bg-white/20")}>{l[0]}<span className="text-[#F0C48A]">-&gt;</span></a>)}
</div>
<div className="grid grid-cols-2 gap-3 border-t border-white/15 p-5">
<a href="/visit" className="rounded-full border border-white/50 bg-white/10 px-5 py-3.5 text-center font-black text-white backdrop-blur transition hover:bg-white/20">Plan Visit</a>
<a href="/prayer" className="rounded-full bg-gradient-to-r from-[#083344] to-[#A78BFA] px-5 py-3.5 text-center font-black text-white shadow-lg transition hover:brightness-110">Request Prayer</a></div>
</div></>}
</nav>}
