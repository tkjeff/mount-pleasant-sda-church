import Hero from "./hero";
import Countdown from "./countdown";
import ContactForm from "./contact-form";
export const dynamic="force-dynamic";

const ministries=[
["Community Services","Sharing Christ's love through community service, health education, humanitarian assistance, and food and clothing ministry.","/hero.jpg"],
["Sabbath School","Engaging Bible study and spiritual growth for all age groups every Saturday morning through quarterly lessons.","/mount-pleasant/sabbath-school.jpg"],
["Health Ministry","Promoting the Adventist health message through plant-based nutrition, natural remedies, and whole-person well-being.","/church.jpg"],
["Youth Ministry","Supporting the spiritual, mental and physical development of young people through Pathfinder activities.","/event-pathfinder.jpg"],
["Pathfinders","Camping, honours, marching, Bible study and community service for children and young people.","/event-pathfinder.jpg"],
["Adventist Education","Wholistic education that develops mind, body and spirit for service.","/mount-pleasant/bible-study.jpg"],
["Literature Ministry","Sharing Bible truth through Christian books, magazines and personal witness.","/mount-pleasant/podcast.jpg"],
["Personal Ministries","Equipping church members to give Bible studies and share the everlasting gospel.","/bible-study.jpg"]
] as const;

const ways=[
"Join Sabbath Community Service",
"Support the Food & Clothing Ministry",
"Participate in Health Ministry Events",
"Help with Bible Study Programs",
"Support Adventist Education",
"Join the Literature Ministry",
"Assist Youth & Pathfinder Programs"
];

const testimonials=[
["Mrs Sarah Moyo","The Sabbath School lessons are enlightening and give me practical truth for the week."],
["Mr John Dube","The health ministry's wholistic approach has helped our family care for body, mind and spirit."],
["Ms Linda Chikanga","My Bible study group deepened my understanding of the Three Angels' Messages."],
["Mr Tinashe Moyo","The Pathfinder club is helping children learn Christian values, leadership and service."],
["Mrs Grace Ndlovu","I found Sabbath truth, warm fellowship and thoughtful doctrinal teaching here."]
] as const;

export default async function Home(){
  return <main>
    <div data-loc="hero"><Hero/></div>

    <section className="px-6 py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 border-y border-[#D8B66B]/70 py-7 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-black uppercase tracking-[.28em] text-[#4C2854]">Sabbath Announcement</p>
          <h2 className="mt-2 text-3xl text-[#24152A]">All are welcome to worship with us</h2>
          <p className="mt-2 text-[#665D69]">Sabbath School 9:00 AM · Divine Worship 11:00 AM · 175 Waller Avenue, Mt Pleasant</p>
        </div>
        <a href="/visit" className="shrink-0 rounded-full bg-[#351B3D] px-7 py-4 text-center font-black text-white">Plan Your Visit</a>
      </div>
    </section>

    <section className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="font-black uppercase tracking-[.28em] text-[#4C2854]">Welcome Home</p>
          <h2 className="mt-3 max-w-3xl text-5xl lg:text-6xl">Faith for the whole person</h2>
          <p className="mt-6 max-w-2xl text-lg leading-loose text-[#665D69]">
            Mount Pleasant Seventh-day Adventist Church is committed to sharing the Three Angels' Messages and preparing people for Christ's soon return, ministering to the whole person physically, mentally and spiritually.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/churches" className="rounded-full bg-[#351B3D] px-7 py-4 font-black text-white">About the Church</a>
            <a href="/beliefs" className="rounded-full border-2 border-[#4C2854] px-7 py-4 font-black text-[#351B3D]">Our Beliefs</a>
          </div>
        </div>
        <img src="/mount-pleasant/bible-study.jpg" alt="Church members studying the Bible together" className="min-h-[380px] w-full rounded-[2rem] object-cover shadow-xl"/>
      </div>
    </section>

    <section className="mx-auto max-w-[1400px] px-6 py-12">
      <div className="grid gap-px overflow-hidden rounded-[2rem] bg-[#D8B66B]/60 sm:grid-cols-2 lg:grid-cols-4">
        {[["500","Bible Studies Given"],["1500","Church Members"],["300","Pathfinder Activities"],["2000","Community Service Hours"]].map(([n,label])=>
          <div key={label} className="bg-[#FFFaf1] px-6 py-10 text-center"><b className="serif text-5xl text-[#351B3D]">{n}</b><p className="mt-2 font-black uppercase tracking-[.12em] text-[#665D69]">{label}</p></div>)}
      </div>
    </section>

    <section className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="flex items-end justify-between gap-6">
        <div><p className="font-black uppercase tracking-[.28em] text-[#4C2854]">Get Connected</p><h2 className="mt-3 text-5xl">Our Ministries</h2></div>
        <a href="/departments" className="hidden rounded-full border-2 border-[#4C2854] px-6 py-3 font-black text-[#351B3D] sm:block">View All</a>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ministries.map(([title,text,image])=><a href="/departments" key={title} className="overflow-hidden rounded-[1.5rem] border border-[#4C2854]/10 bg-[#FFFaf1] shadow-lg">
          <img src={image} alt={title} className="h-44 w-full object-cover"/>
          <div className="p-6"><h3 className="text-2xl">{title}</h3><p className="mt-3 text-[#665D69]">{text}</p></div>
        </a>)}
      </div>
    </section>

    <section className="bg-[#351B3D] px-6 py-16 text-white">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-black uppercase tracking-[.28em] text-[#D8B66B]">Seven Ways to Serve</p>
        <h2 className="mt-3 text-5xl text-white">Share God's Love</h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-[#D8B66B]/40 bg-[#D8B66B]/30 md:grid-cols-2">
          {ways.map((way,i)=><div key={way} className="flex gap-5 bg-[#351B3D] px-6 py-5"><span className="serif text-2xl text-[#D8B66B]">{String(i+1).padStart(2,"0")}</span><p className="font-bold text-white">{way}</p></div>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="text-center"><p className="font-black uppercase tracking-[.28em] text-[#4C2854]">Church Family Stories</p><h2 className="mt-3 text-5xl">What Members Say</h2></div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(([name,quote])=><blockquote key={name} className="rounded-[1.5rem] border border-[#4C2854]/10 bg-[#FFFaf1] p-7 shadow-lg">
          <p className="serif text-xl italic leading-relaxed text-[#351B3D]">“{quote}”</p><cite className="mt-5 block not-italic font-black text-[#665D69]">{name}</cite>
        </blockquote>)}
      </div>
    </section>

    <section className="relative overflow-hidden">
      <img src="/mount-pleasant/choir.jpg" alt="Mount Pleasant church worship" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-[#24152A]/78"/>
      <div className="relative mx-auto max-w-[1400px] px-6 py-20 text-center text-white">
        <p className="font-black uppercase tracking-[.28em] text-[#D8B66B]">Join Us This Sabbath</p>
        <h2 className="mt-3 text-5xl text-white">There is a place for you here</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90">Sabbath School at 9:00 AM · Divine Worship at 11:00 AM<br/>175 Waller Avenue, Mt Pleasant, Harare</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="/visit" className="rounded-full bg-[#D8B66B] px-8 py-4 font-black text-[#24152A]">Plan Your Visit</a><a href="/prayer" className="rounded-full border-2 border-white px-8 py-4 font-black text-white">Request Prayer</a></div>
      </div>
    </section>

    <section className="px-6 py-8"><ContactForm newsletter/></section>
  </main>;
}
