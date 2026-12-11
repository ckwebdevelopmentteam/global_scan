import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeartHandshake, ScanLine, Users } from "lucide-react";
import { Reveal } from "@/components/page-motion";
import { CareerOpportunities } from "@/components/career-opportunities";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";

export const metadata: Metadata = {
  title: "Careers | Global Scans, Malappuram",
  description: "Explore full-time Radiologist, Radiographer, Nursing and Medical Transcription Typist opportunities at Global Scans in Malappuram.",
};


export default function CareersPage() {
  return (
    <>
      <section className={styles.careerHero}>
        <div className={common.wrap}><nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/#home">Home</Link><span>/</span><span>Careers</span></nav><div className={styles.careerTop}><Reveal><p className={styles.label}>GOOD PEOPLE. MEANINGFUL WORK.</p><h1 className={styles.title}>Care is a<br /><span>team effort.</span></h1></Reveal><Reveal delay={.12}><p className={styles.body}>Bring your expertise, curiosity, and care. Start a conversation about contributing to our team in Malappuram.</p><a href="#open-roles" data-site-button className={common.primary}>Explore opportunities</a></Reveal></div></div>
        <Reveal className={styles.careerImage}><Image src="/images/team.webp" alt="The team at Global Scans in Malappuram" fill loading="eager" sizes="85vw" /></Reveal>
      </section>
      <div className={`${common.wrap} ${styles.careerCaption}`}><span>THE PEOPLE BEHIND GLOBAL SCANS</span><span>Medimall, Malappuram</span></div>
      <CareerOpportunities />
      <section className={`${common.wrap} ${styles.culture}`}><Reveal><p className={styles.label}>MAKE YOUR WORK MATTER</p><h2 className={styles.heading}>Your strengths.<br /><span>Our shared focus.</span></h2><p className={styles.body}>Every role helps shape the patient experience. From reception to the imaging suite, thoughtful care depends on a team.</p></Reveal><div>{[{Icon:HeartHandshake,title:"See the person first",copy:"Bring a considerate approach to people who look to us for guidance and care."},{Icon:Users,title:"Work together",copy:"Imaging, nursing, patient relations, and operations each contribute a different perspective."},{Icon:ScanLine,title:"Care about the details",copy:"Bring a careful, professional approach to every examination and every conversation."}].map(({Icon,title,copy}) => <Reveal className={styles.cultureRow} key={title}><Icon size={28} strokeWidth={1.3} /><div><h3>{title}</h3><p>{copy}</p></div></Reveal>)}</div></section>

    </>
  );
}
