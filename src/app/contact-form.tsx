"use client";
import {useState,useEffect} from "react";
export default function ContactForm({newsletter=false}:any){
const [f,setF]=useState<any>({});const [cfg,setCfg]=useState<any>({});useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCfg(j.content?.find((x:any)=>x.key==="settings")?.value||{})).catch(()=>{})},[]);const [m,setM]=useState("");
async function send(e:any){e.preventDefault();const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:newsletter?"newsletter":"contact",...f})});
setM(r.ok?(newsletter?"Subscribed. Welcome to church updates.":"Message sent. Church office will respond."):"Failed, please WhatsApp church.");if(r.ok)setF({})}
const input=(k:string,p:string,type="text")=><label className="grid gap-1.5 text-left"><span className="font-black text-[#030A18]">{k==="name"?"Your Full Name":k==="email"?"Your Email Address":k==="phone"?"Phone / WhatsApp Number":"Subject"}</span><input type={type} required={k==="name"||k==="email"} placeholder={p} value={f[k]||""} onChange={e=>setF({...f,[k]:e.target.value})} className="w-full rounded-xl border-2 border-[#0F766E] bg-white p-3.5 font-semibold text-[#030A18]"/></label>;
return <form onSubmit={send} className="mount-pleasant-form mx-auto my-14 grid max-w-3xl gap-4 rounded-3xl p-7">
<h2 className="text-3xl font-black text-[#030A18]">{newsletter?cfg.newsTitle||"Subscribe to Church Announcements by Email":cfg.contactTitle||"Send Us a Message"}</h2>
<p className="text-slate-600">{newsletter?cfg.newsIntro||"Enter your name and email below to receive Sabbath programmes, events and mission updates from Mount Pleasant SDA Church.":cfg.contactIntro||"Bible study, visit, prayer, membership or general enquiry."}</p>
{input("name",cfg.phName||"e.g. John Moyo")}{input("email",cfg.phEmail||"e.g. john@example.com","email")}
{!newsletter&&<>{input("phone",cfg.phPhone||"Phone / WhatsApp")}{input("subject",cfg.phSubject||"Subject")}
<textarea required placeholder={cfg.phMessage||"Your message"} rows={5} value={f.message||""} onChange={e=>setF({...f,message:e.target.value})} className="w-full rounded-xl mount-pleasant-input p-3.5"/></>}
<button className="rounded-full bg-[#0F766E] px-8 py-4 font-black text-white">{newsletter?cfg.newsBtn||"Subscribe by Email":cfg.contactBtn||"Send Message"}</button>
{m&&<p className="rounded-xl bg-emerald-100 p-4 font-bold text-[#030A18]">{m}</p>}</form>}
