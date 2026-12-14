import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, HeartHandshake, MapPin, MessagesSquare, Phone } from "lucide-react";
import { Reveal } from "@/components/page-motion";
import { PageCTA } from "@/components/inner-page";
import { ActionButton } from "@/components/site-actions";
import { clinic } from "@/lib/clinic";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";
import about from "@/components/about-additions.module.css";
import cardEffects from "@/components/service-card-effects.module.css";
import doctorsStyles from "@/components/doctors.module.css";

export const metadata: Metadata = {
  title: "About Us | Dr Nisar’s Global Scans",
  description: "Get to know Dr Nisar’s Global Scans & Diagnostic Centre in Malappuram, where diagnostic imaging, interventional radiology and personal care come together.",
};

const commitments = [
  { Icon: HeartHandshake, title: "See the person first", text: "A scan can bring questions, uncertainty, or a change to your day. We want the experience around it to feel considerate, with room to discuss what matters to you." },
  { Icon: MessagesSquare, title: "Make room for questions", text: "From understanding your appointment to knowing how to collect your report, clear communication helps you plan. Ask the team whenever you need a little more clarity." },
  { Icon: ClipboardCheck, title: "Keep the next step clear", text: "Imaging is one part of your care. Confirm the details of your examination with us, then take your report back to your referring clinician to discuss what comes next." },
];

const doctors = [
  { name: "Dr. Abdunnisar M", image: "abdunnisar", qualifications: "MBBS, MD, RD, EBIR", role: "Senior Consultant", speciality: "Vascular & Interventional Radiology" },
  { name: "Dr. CA Kadheeja", image: "kadheeja", qualifications: "MBBS, MD, RD, DNB", role: "Senior Consultant", speciality: "Radiology" },
  { name: "Dr. Hijaz Aslam Elayedath", image: "hijaz", qualifications: "MBBS, MD, RD", role: "Consultant Radiologist", speciality: "Radiology" },
  { name: "Dr. Husna Ahammed PC", image: "husna", qualifications: "MBBS, MD, DNB", role: "Consultant", speciality: "Radiology" },
];

export default function AboutPage() {
  return (
    <>
      <section className={`${common.wrap} ${doctorsStyles.hero}`}>
        <Reveal><nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></nav><p className={doctorsStyles.eyebrow}>SERVING MALAPPURAM SINCE 2018</p><h1>The First Complete<br /><span>Diagnostic &amp; Interventional Radiology</span><br />Centre in Malappuram</h1><p className={doctorsStyles.heroDescription}>Founded in 2018, Dr Nisar’s Global Scans & Diagnostic Centre brings diagnostic imaging and interventional radiology together with a personal approach to care.</p><div className={doctorsStyles.heroActions}><Link data-site-button href="#our-doctors" className={common.primary}>Meet our doctors <ArrowUpRight size={17} aria-hidden="true" /></Link><span>Expertise. Compassion. Clarity.</span></div></Reveal>
        <Reveal delay={.12} className={doctorsStyles.heroVisual}><div className={doctorsStyles.heroPortrait}><Image src="/images/doctors/abdunnisar-cutout.png" alt="Dr. Abdunnisar M" fill loading="eager" sizes="(max-width: 700px) 100vw, 40vw" /></div><div className={doctorsStyles.heroCaption}><span>THE PEOPLE BEHIND YOUR CARE</span><strong>Dr. Abdunnisar M</strong><p>Senior Consultant · Vascular &amp; Interventional Radiology</p></div></Reveal>
      </section>
      <section className={doctorsStyles.section} id="our-doctors" aria-labelledby="doctors-title">
        <div className={common.wrap}>
          <Reveal className={doctorsStyles.intro}><div><p className={doctorsStyles.eyebrow}>OUR DOCTORS</p><h2 id="doctors-title">Expertise you can turn to.<br /><span>People you can talk to.</span></h2></div><p>Meet the radiology team at Global Scans. Get to know the doctors and speak with our team to discuss an appointment.</p></Reveal>
          <div className={doctorsStyles.grid}>{doctors.map((doctor) => <article className={doctorsStyles.card} key={doctor.image}><div className={doctorsStyles.portrait}><Image src={`/images/doctors/${doctor.image}-portrait.svg`} alt={doctor.name} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" /></div><div className={doctorsStyles.profile}><p className={doctorsStyles.role}>{doctor.role}</p><h3>{doctor.name}</h3><p className={doctorsStyles.qualifications}>{doctor.qualifications}</p><p className={doctorsStyles.speciality}>{doctor.speciality}</p><ActionButton doctor={doctor.name} className={doctorsStyles.book} label={`Book Your Consultation with ${doctor.name}`}>Book Your Consultation <ArrowUpRight size={17} aria-hidden="true" /></ActionButton></div></article>)}</div>
          <p className={doctorsStyles.note}>Contact our team to confirm doctor availability and the appointment appropriate to your referral.</p>
        </div>
      </section>
      <section className={`${common.wrap} ${about.history}`} aria-labelledby="about-history-title" id="our-story">
        <div className={about.facts}>
          <div><strong>2018</strong><span>Founded in Malappuram</span></div>
          <div><strong>5,000+</strong><span>Patients served*</span></div>
          <div><strong>Local care</strong><span>Rooted in Malappuram</span></div>
          <div><strong>One focus</strong><span>People at the centre of care</span></div>
        </div>
        <p className={about.factSource}>*Patient figure published on the <a href="https://www.drnhc.com/dngsdc/" target="_blank" rel="noreferrer">clinic’s official website</a>.</p>
        <div className={about.historyGrid}>
          <Reveal><p className={about.label}>OUR BEGINNINGS. OUR CONTINUING PURPOSE.</p><h2 id="about-history-title">Since 2018.<br /><span>Here for the community.</span></h2><p>Global Scans was founded with a vision to make reliable, accessible, and high-quality diagnostic services available to the community. Beginning with ultrasound and CT, the centre has expanded its range while keeping patients and referring clinicians at the heart of its work.</p><p>Our story is one of growing diagnostic capability and a continuing commitment to accuracy, compassion, innovation, and integrity.</p></Reveal>
          <ol className={about.historyTimeline}>
            <li><span>2018 · THE BEGINNING</span><h3>A local diagnostic centre</h3><p>Dr Nisar’s Global Scans & Diagnostic Centre opens with ultrasound and CT scan services in Malappuram.</p></li>
            <li><span>BUILDING OUR CAPABILITIES</span><h3>A broader view of care</h3><p>The centre expands its range to include MRI, mammography, digital X-ray, and echocardiography alongside ultrasound and CT.</p></li>
            <li><span>TODAY · MEDIMALL, MALAPPURAM</span><h3>The same purpose, carried forward</h3><p>From our centre on Valiyavaramba Road, we continue to support patients and their doctors with diagnostic imaging and guidance around their visit.</p></li>
          </ol>
        </div>
      </section>
      <section id="our-purpose" className={`${styles.manifesto} ${about.manifesto}`}><div className={`${common.wrap} ${styles.manifestoGrid}`}><div className={about.purposeAside}>
          <p className={styles.label}>WHY WE’RE HERE</p>
          <div className={about.careMotif} aria-hidden="true">
            <span className={about.orbitOne} /><span className={about.orbitTwo} /><span className={about.orbitThree} />
            <span className={about.orbitDot} /><span className={about.careCore}><HeartHandshake size={44} strokeWidth={1.1} /></span>
            <span className={about.careTag}>You, at the centre.</span>
          </div>
          <div className={about.purposeCaption}><span>OUR EVERYDAY PURPOSE</span><strong>A clearer picture.<br />A more human experience.</strong></div>
        </div><Reveal><h2>Behind every scan is someone looking for answers. The experience around it deserves just as much care.</h2><p className={styles.body}>Knowing where to go, what to expect, and who to ask can make an important step feel more considered. That’s the experience we work towards.</p></Reveal></div></section>
      <section className={`${common.wrap} ${about.commitments}`} aria-labelledby="about-care-title" id="our-care">
        <Reveal className={about.intro}><div><p className={about.label}>HOW WE WORK TO EARN YOUR TRUST</p><h2 id="about-care-title">Trust begins with people.<br /><span>And care in the details.</span></h2></div><p>Our stated values—accuracy, compassion, innovation, and integrity—guide how we approach diagnostic care. That means attention to the examination and the experience around it.</p></Reveal>
        <div className={about.valueGrid}>{commitments.map(({ Icon, title, text }, index) => <article className={`${about.valueCard} ${cardEffects.card}`} key={title}><div className={about.valueTop}><span className={about.icon}><Icon size={28} strokeWidth={1.4} aria-hidden="true" /></span><span data-card-text>0{index + 1}</span></div><h3 data-card-text>{title}</h3><p data-card-text>{text}</p></article>)}</div>
      </section>
      <section className={`${common.wrap} ${styles.aboutChapters}`}>
        <div><p className={styles.label}>OUR APPROACH</p><h2 className={styles.heading}>Clarity.<br />Consideration.<br /><span>Connection.</span></h2></div>
        <div>{[["A clear purpose", "To support informed healthcare decisions through diagnostic imaging, with a clear connection between your examination and the conversation with your doctor."],["A considered experience", "Time for questions and guidance through your visit. Clear information on preparation, appointments, pricing, and collecting your report."],["A local connection", "Find us at Medimall on Valiyavaramba Road, Down Hill. Our team is here to help you take the next step, whether it’s your first scan or a return visit."]].map(([title,copy]) => <Reveal className={styles.aboutChapter} key={title}><h3>{title}</h3><p>{copy}</p></Reveal>)}</div>
      </section>
      <section className={`${common.wrap} ${styles.teamChapter} ${about.team}`}><div className={styles.teamPhoto}><Image src="/images/team.webp" alt="The Global Scans team together at reception" fill sizes="(max-width: 700px) 100vw, 65vw" /></div><Reveal className={styles.teamCopy}><p className={styles.label}>CARE TAKES PEOPLE</p><h2 className={styles.heading}>Many roles.<br />A shared purpose.</h2><p className={styles.body}>From your first hello to the guidance around your examination, our people shape the experience.</p><Link href="/facility" className={common.inlineLink}>Get to know our centre</Link></Reveal></section>
      <section className={about.connection} aria-labelledby="about-connection-title">
        <div className={`${common.wrap} ${about.connectionGrid}`}><Reveal><p className={about.label}>PART OF YOUR CARE JOURNEY</p><h2 id="about-connection-title">A clearer picture.<br /><span>A more connected next step.</span></h2><p>We see diagnostic imaging as a connection between your appointment and the conversation with your doctor. Knowing what to bring, what to ask, and how to receive your report helps keep that journey clear.</p></Reveal><div className={about.connectionList}>{[["Before your scan", "Share your referral and relevant previous reports. Confirm the examination, preparation, and cost with our team before your visit."],["Around your appointment", "Tell us about questions or support needs when booking. The team can explain what to expect and discuss arrangements for your visit."],["After your examination", "Confirm when and how to collect your report. Your referring clinician can explain the findings in the context of your health and care plan."]].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></div>
      </section>
      <section className={`${common.wrap} ${about.local}`} aria-labelledby="about-local-title"><div className={about.localPhoto}><Image src="/images/reception.webp" alt="The reception at Global Scans in Medimall, Malappuram" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><Reveal className={about.localCopy}><p className={about.label}>HERE IN MALAPPURAM</p><h2 id="about-local-title">A local centre.<br /><span>A personal connection.</span></h2><p>Find us at Medimall on Valiyavaramba Road, Down Hill. Whether you’re planning your first visit or returning for another examination, our team is here to help you organise the details.</p><div className={about.address}><MapPin size={20} strokeWidth={1.4} aria-hidden="true" /><p>Second Floor, Medimall<br />Valiyavaramba Road, Down Hill P.O<br />Malappuram, Kerala 676519</p></div><div className={about.localActions}><Link data-site-button className={common.primary} href="/contact">Plan your visit <ArrowUpRight size={16} aria-hidden="true" /></Link><a href={clinic.telephone}><Phone size={16} aria-hidden="true" />{clinic.phone}</a></div><p className={about.accessNote}>Please speak with the team before travelling if you need help reaching our second-floor centre.</p></Reveal></section>
      <PageCTA branded title="Your next step starts with a conversation." description="Speak with our team about your referral, scan availability, preparation, and visiting Global Scans. We’re here to help you plan." />
    </>
  );
}
