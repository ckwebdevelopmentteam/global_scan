import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Accessibility, ArrowUpRight, Check, ChevronDown, ClipboardList, MapPin, MessagesSquare } from "lucide-react";
import { FacilityGallery } from "@/components/facility-gallery";
import { PageCTA } from "@/components/inner-page";
import { Reveal } from "@/components/page-motion";
import { clinic, services } from "@/lib/clinic";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";
import facility from "@/components/facility-additions.module.css";
import cardEffects from "@/components/service-card-effects.module.css";

export const metadata: Metadata = {
  title: "Our Facility | Global Scans, Malappuram",
  description: "Take a look inside Global Scans at Medimall, Malappuram. Explore our scanning room, reception and patient lounge.",
};

const visitSteps = [
  ["A first hello", "Check in with the team", "Share your referral and any relevant previous reports. Let us know about questions or support you would like during your visit."],
  ["A little preparation", "Know what comes next", "The team will guide you through the preparation for your examination and explain where you need to go."],
  ["Your examination", "Take it one step at a time", "Follow the team’s guidance during your scan. If you feel uncomfortable or need clarification, let them know."],
  ["Your next step", "Plan for your report", "Before leaving, confirm when your report is expected, how to collect it, and what to take to your referring doctor."],
];

const facilityEquipment: Record<string, { image: string; alt: string }> = {
  mri: { image: "/images/scanner-room.webp", alt: "MRI scanner and empty scanning bed at Global Scans" },
  ct: { image: "/images/facility-ct-equipment.png", alt: "CT scanner with an empty patient table; edited equipment illustration" },
  ultrasound: { image: "/images/facility-ultrasound-machine.png", alt: "Representative diagnostic ultrasound machine with a front-facing screen and probes" },
  mammography: { image: "/images/facility-mammography-machine.png", alt: "Representative digital mammography machine with its imaging arm and compression paddle" },
  echo: { image: "/images/facility-echo-machine.png", alt: "Representative echocardiography machine with a cardiac ultrasound display" },
  xray: { image: "/images/facility-xray-machine.png", alt: "Representative digital X-ray equipment with an empty table, tube, and upright detector" },
};

const facilityQuestions = [
  ["Where is the centre located?", "You’ll find us on the second floor of Medimall, Valiyavaramba Road, Down Hill P.O, Malappuram, Kerala 676519. Use the directions link below to plan your journey."],
  ["Should I book before visiting?", "Contact the team before travelling to confirm scan availability, your appointment, the price, and any preparation. An enquiry becomes a confirmed booking once the clinic team responds."],
  ["What should I bring with me?", "Bring your referral and any relevant previous scan images, reports, or other documents requested by the clinic. Ask the team when booking if anything else is needed for your examination."],
  ["Can I discuss accessibility or support needs?", "Yes. Please contact us before your visit to discuss mobility needs or any help you may need reaching our second-floor centre. The team can explain the available arrangements."],
  ["How long should I allow for my visit?", "The time depends on the examination and its preparation. Ask the team for an estimate when booking, and confirm report timing separately before you leave."],
];

export default function FacilityPage() {
  return (
    <>
      <section className={styles.facilityHero}>
        <Image src="/images/reception.webp" alt="The reception at Global Scans, Medimall" fill loading="eager" sizes="100vw" />
        <div className={styles.facilityHeroCopy}>
          <nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/#home">Home</Link><span>/</span><span>Facility</span></nav>
          <Reveal><p className={styles.label}>STEP INSIDE GLOBAL SCANS</p><h1 className={styles.title}>A place for care.<br /><span>Space to feel calm.</span></h1><p className={styles.body}>Familiarise yourself with our centre before your visit. A warm welcome, considered spaces, and imaging with purpose.</p></Reveal>
        </div>
      </section>
      <div className={`${common.wrap} ${styles.facilityStrip}`}><p><MapPin size={19} strokeWidth={1.4} />Second Floor, Medimall · Malappuram, Kerala</p><Link href="/contact" className={common.inlineLink}>Location & directions</Link></div>
      <section className={`${common.wrap} ${styles.facilityGallery}`}>
        <Reveal className={styles.facilityGalleryIntro}><div><p className={styles.label}>TAKE A CLOSER LOOK</p><h2 className={styles.heading}>Your visit, in view.</h2></div><p className={styles.body}>Explore our reception, MRI room, and patient lounge. Select a photograph to look around.</p></Reveal>
        <FacilityGallery />
      </section>
      <section className={`${common.wrap} ${facility.imaging}`} id="facility-imaging" aria-labelledby="facility-imaging-title">
        <Reveal className={facility.sectionIntro}>
          <div><p className={facility.label}>SPACES WITH A PURPOSE</p><h2 id="facility-imaging-title">Different examinations.<br /><span>The same thoughtful care.</span></h2></div>
          <p>Get familiar with some of the imaging services at our centre. Your referring clinician guides which examination is right for you.</p>
        </Reveal>
        <div className={facility.imagingGrid}>
          {services.map((service, index) => (
            <article className={`${facility.imagingCard} ${cardEffects.card}`} key={service.id}>
              <div className={facility.imagingPhoto}><Image src={facilityEquipment[service.id].image} alt={facilityEquipment[service.id].alt} fill sizes="(max-width: 700px) 100vw, 33vw" /><span>{service.tag}</span></div>
              <div className={facility.imagingCopy}><span data-card-text className={facility.number}>0{index + 1} / IMAGING AT GLOBAL SCANS</span><h3 data-card-text>{service.name}</h3><p data-card-text>{service.detail}</p><Link data-site-button data-card-action href={`/services#${service.id}`}>Explore this service <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            </article>
          ))}
        </div>
        <p className={facility.serviceNote}>Equipment images are representative. <Link href="/services">Explore all services <ArrowUpRight size={14} aria-hidden="true" /></Link></p>
      </section>
      <section className={facility.journey} aria-labelledby="facility-journey-title">
        <div className={common.wrap}>
          <Reveal className={facility.sectionIntro}><div><p className={facility.label}>FROM ARRIVAL TO WHAT’S NEXT</p><h2 id="facility-journey-title">A familiar route.<br /><span>Even on your first visit.</span></h2></div><p>A simple guide to the moments around your scan, so you can arrive with a clearer idea of what to expect.</p></Reveal>
          <ol className={facility.steps}>{visitSteps.map(([label, title, copy], index) => <li key={title}><Reveal delay={index * .06}><span className={facility.stepNumber}>0{index + 1}</span><p className={facility.stepLabel}>{label}</p><h3>{title}</h3><p>{copy}</p></Reveal></li>)}</ol>
        </div>
      </section>
      <section className={`${common.wrap} ${styles.visitBoard} ${facility.preparation}`}>
        <Reveal><p className={styles.label}>MAKE YOURSELF FAMILIAR</p><h2 className={styles.heading}>Before you arrive,<br /><span>let’s make a plan.</span></h2><p className={styles.body}>A short conversation before your appointment helps us guide your visit from the moment you arrive.</p><Link href="/contact" data-site-button className={common.primary}>Plan your visit</Link></Reveal>
        <div className={styles.visitList}>
          {[{Icon:ClipboardList,title:"Bring the essentials",text:"Bring your referral and relevant previous reports. Confirm preparation instructions for your specific scan."},{Icon:Accessibility,title:"Tell us what you need",text:"Let the team know about any mobility or assistance needs before your visit to our second-floor centre."},{Icon:MessagesSquare,title:"Ask your questions",text:"Confirm your appointment, pricing, and expected report timing with the team before setting off."}].map(({Icon,title,text}) => <Reveal className={styles.visitItem} key={title}><Icon size={23} strokeWidth={1.3} /><div><h3>{title}</h3><p>{text}</p></div></Reveal>)}
        </div>
      </section>
      <section className={`${common.wrap} ${facility.questions}`} aria-labelledby="facility-faq-title">
        <Reveal><p className={facility.label}>A FEW PRACTICAL DETAILS</p><h2 id="facility-faq-title">Before you set off.<br /><span>A little more clarity.</span></h2><p className={facility.faqDescription}>Questions about finding us, preparing for your visit, or arranging support? Start here, or speak with our team.</p><div className={facility.locationNote}><MapPin size={23} strokeWidth={1.4} aria-hidden="true" /><div><strong>Find us at Medimall</strong><p>Second Floor · Valiyavaramba Road<br />Malappuram, Kerala 676519</p><a href={clinic.maps} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} aria-hidden="true" /></a></div></div></Reveal>
        <div className={facility.faqList}>{facilityQuestions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}<p className={facility.helpNote}><Check size={16} aria-hidden="true" />Confirm appointment details and preparation with our team before travelling.</p></div>
      </section>
      <PageCTA branded title="Let’s make your visit a little easier." description="Talk to our team about your referral, appointment, or support needs. We’ll help you plan your next step at Global Scans." />
    </>
  );
}
