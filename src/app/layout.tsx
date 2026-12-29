import Sticky from "./sticky";import LayoutBlocks from "./layout-blocks";import SmallBlocks from "./small-blocks";import Nav from "./nav";import Chatbot from "./chatbot";import {HeaderBrand,FooterInfo,DesignVars,FooterWrap,FooterLinks,FooterSlogan,Copyright} from "./site-settings";
import "./globals.css";
const church="Seventh"+"-day Adventist Church";
export const metadata={title:{default:"Mount Pleasant SDA Church | Growing in Faith",template:"%s | Mount Pleasant SDA Church"},description:"Mount Pleasant Seventh-day Adventist Church, Harare. Sabbath worship, Bible study, sermons, ministries, prayer, events and OneVoice27 mission.",keywords:["Mount Pleasant SDA","Seventh-day Adventist","Harare church","Sabbath","sermons","Pathfinders","OneVoice27"],icons:{icon:"/logo.png"},openGraph:{title:"Mount Pleasant SDA Church",description:"Sharing Christ's Love Through Service and Fellowship Join us this Sabbath in 175 Waller Avenue, Mt Pleasant, Harare, Zimbabwe.",type:"website",images:[{url:"/hero.jpg",width:1200,height:630,alt:"Mount Pleasant SDA Church"}]},twitter:{card:"summary_large_image",title:"Mount Pleasant SDA Church",description:"Join us this Sabbath. Sermons, ministries, prayer and events.",images:["/choir.jpg"]}};
const links=[["Home","/"],["About Us","/churches"],["Plan Your Visit","/visit"],["Giving","/giving"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Admin Login","/login"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<DesignVars/><SmallBlocks/><LayoutBlocks header={<header className="fixed inset-x-0 top-0 z-[100] text-white"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-16">
<HeaderBrand/>
<div className="hidden text-center lg:block"><p className="text-[10px] font-black uppercase tracking-[.22em] text-[#D8B66B]">Sabbath</p><p className="mt-1 text-xs font-bold text-white">School 9:00 AM · Worship 11:00 AM</p></div>
<Nav/></div></header>} chatbot={<Chatbot/>} sticky={<Sticky/>} footer={<>
<section className="bg-white px-6 py-16">{/* MOUNT PLEASANT FOOTER CTA */}<div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-8 rounded-[2.5rem] bg-gradient-to-r from-[#030A18] to-[#0F766E] px-10 py-12 text-white shadow-2xl">
<div><p className="font-black tracking-[.3em] text-emerald-200">JOIN US THIS SABBATH</p><h2 className="serif mt-3 text-4xl lg:text-5xl">You Belong Here.</h2></div>
<div className="flex gap-4"><a href="/visit" className="rounded-full bg-[#F3C969] px-8 py-4 font-black text-[#24152A]">Plan Visit</a><a href="/prayer" className="rounded-full border-2 border-white px-8 py-4 font-black">Prayer</a></div></div></section>
<FooterWrap><div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-20 md:grid-cols-5">

<FooterLinks/>
<FooterInfo/>

<FooterSlogan/>
</div><div className="border-t border-white/10 px-6 py-5 text-center text-sm"><Copyright/> <span className="float-right">Privacy Policy | Terms of Use | Sitemap</span></div></FooterWrap>
</>}>{children}</LayoutBlocks></body></html>}