import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  HeartHandshake,
  Layers,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Reveal } from "@/components/page-motion";
import { ActionButton } from "@/components/site-actions";
import { approvedDoctors as doctors } from "@/lib/content-approvals";
import { clinic } from "@/lib/clinic";
import { clinicIdentity, specializedProcedureCategories } from "@/lib/interventional";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";
import about from "@/components/about-additions.module.css";
import cardEffects from "@/components/service-card-effects.module.css";
import doctorsStyles from "@/components/doctors.module.css";

export const metadata: Metadata = {
  title: "About Us | Dr Nisar’s Global Scans",
  description: "Get to know Dr Nisar’s Global Scans & Diagnostic Centre in Malappuram, where diagnostic imaging, interventional radiology and personal care come together.",
};

const irExpertise = [
  {
    title: "Non-surgical precision",
    text: "Targeted image-guided treatments for vascular, oncological, neurological, and musculoskeletal conditions without open surgery.",
  },
  {
    title: "Outpatient recovery",
    text: "Most procedures use local or intravenous sedation, reducing hospital stays, discomfort, and downtime.",
  },
  {
    title: "Patient-centric safety",
    text: "Personalized treatment planning guided by real-time ultrasound, fluoroscopy, CT, and MRI with a focus on long-term well-being.",
  },
];

const irWhyChooseUs = [
  {
    Icon: Cpu,
    title: "State-of-the-Art Technology",
    text: "Equipped with high-end imaging and treatment facilities for precise, safe image-guided procedures.",
  },
  {
    Icon: Sparkles,
    title: "Minimally Invasive Treatments",
    text: "Reduced pain, lower procedural risks, and quicker recovery compared to traditional surgery.",
  },
  {
    Icon: UserCheck,
    title: "Expert-Led Approach",
    text: "A highly skilled team specializing in diagnostic imaging and interventional radiology treatments.",
  },
  {
    Icon: ShieldCheck,
    title: "Personalized Care",
    text: "Customized treatment plans designed around individual patient needs and referring clinician goals.",
  },
  {
    Icon: Layers,
    title: "Comprehensive Medical Solutions",
    text: "Diagnostic imaging and a wide range of interventional procedures together under one roof.",
  },
];

const commitments = [
  { Icon: HeartHandshake, title: "See the person first", text: "A scan can bring questions, uncertainty, or a change to your day. We want the experience around it to feel considerate, with room to discuss what matters to you." },
  { Icon: MessagesSquare, title: "Make room for questions", text: "From understanding your appointment to knowing how to collect your report, clear communication helps you plan. Ask the team whenever you need a little more clarity." },
  { Icon: ClipboardCheck, title: "Keep the next step clear", text: "Imaging is one part of your care. Confirm the details of your examination with us, then take your report back to your referring clinician to discuss what comes next." },
];

export default function AboutPage() {
  return (
    <>
      <section className={`${common.wrap} ${doctorsStyles.hero}`}>
        <Reveal><nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></nav><p className={doctorsStyles.eyebrow}>SERVING MALAPPURAM SINCE 2018</p><h1>Since 2018.<br /><span>Diagnostics &amp; Interventional</span><br />Radiology in Malappuram</h1><p className={doctorsStyles.heroDescription}>Founded in 2018 with ultrasound and CT in Malappuram, Dr Nisar’s Global Scans has grown to pioneer minimally invasive, image-guided treatments—offering safer, faster alternatives to traditional surgery alongside comprehensive diagnostic care.</p><div className={doctorsStyles.heroActions}><Link data-site-button href="#our-doctors" className={common.primary}>Meet our doctors <ArrowUpRight size={17} aria-hidden="true" /></Link><span>Compassion. Precision. Excellence.</span></div></Reveal>
        {doctors[0] && <Reveal delay={.12} className={doctorsStyles.heroVisual}><div className={doctorsStyles.heroPortrait}><Image src={doctors[0].image === "abdunnisar" ? "/images/doctors/abdunnisar-cutout.png" : `/images/doctors/${doctors[0].image}-portrait.svg`} alt={doctors[0].name} fill loading="eager" sizes="(max-width: 700px) 100vw, 40vw" /></div><div className={doctorsStyles.heroCaption}><strong>{doctors[0].name}</strong><p>{doctors[0].role} · {doctors[0].speciality}</p></div></Reveal>}
      </section>
      <section className={doctorsStyles.section} id="our-doctors" aria-labelledby="doctors-title">
        <div className={common.wrap}>
          <Reveal className={doctorsStyles.intro}><div><p className={doctorsStyles.eyebrow}>OUR DOCTORS</p><h2 id="doctors-title">Expertise you can turn to.<br /><span>People you can talk to.</span></h2></div><p>Meet the radiology team at Global Scans. Get to know the doctors and speak with our team to discuss an appointment.</p></Reveal>
          <div className={doctorsStyles.grid}>{doctors.map((doctor) => <article className={doctorsStyles.card} key={doctor.image}><div className={doctorsStyles.portrait}><Image src={`/images/doctors/${doctor.image}-portrait.svg`} alt={doctor.name} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" /></div><div className={doctorsStyles.profile}><p className={doctorsStyles.role}>{doctor.role}</p><h3>{doctor.name}</h3><p className={doctorsStyles.qualifications}>{doctor.qualifications}</p><p className={doctorsStyles.speciality}>{doctor.speciality}</p>{doctor.experience && <p>{doctor.experience}</p>}<ActionButton doctor={doctor.name} className={doctorsStyles.book} label={`Book Your Consultation with ${doctor.name}`}>Book Your Consultation <ArrowUpRight size={17} aria-hidden="true" /></ActionButton></div></article>)}</div>
          <p className={doctorsStyles.note}><a href={clinic.telephone}>Contact our team</a> to confirm doctor availability and the appointment appropriate to your referral.</p>
        </div>
      </section>
      <section
        id="interventional-radiology"
        aria-labelledby="about-ir-title"
        className="border-y border-[var(--line)] bg-[var(--paper)] py-16 sm:py-20"
      >
        <div className={common.wrap}>
          <Reveal className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className={about.label}>INTERVENTIONAL RADIOLOGY · ADVANCED CARE THROUGH INNOVATION</p>
              <h2
                id="about-ir-title"
                className="mt-3 text-[clamp(28px,3.6vw,44px)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)]"
              >
                Revolutionizing treatment.{" "}
                <span className="text-primary">Minimizing pain.</span>
              </h2>
            </div>
            <p className="text-[15px] leading-[1.7] text-[var(--muted)] sm:text-[16px]">
              Our clinic is a leading centre for interventional radiology—using real-time ultrasound, fluoroscopy, CT, and MRI to deliver accurate, pain-free, minimally invasive treatments as safer and faster alternatives to traditional surgery.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {irExpertise.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--line)] bg-background p-6 shadow-[0_4px_18px_rgba(48,45,37,0.03)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-[0.12em] text-primary">
                    0{idx + 1} · OUR EXPERTISE
                  </span>
                  <CheckCircle2 size={17} className="text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-[18px] font-semibold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[var(--muted)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={about.label}>WHY CHOOSE US</p>
                <h3 className="mt-2 text-[clamp(22px,2.4vw,30px)] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Evidence-based care,{" "}
                  <span className="text-primary">built around your recovery.</span>
                </h3>
              </div>
              <Link
                href="/interventional-radiology"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background px-4 py-2 text-[13px] font-semibold !text-primary transition hover:border-primary hover:bg-primary hover:!text-primary-foreground"
              >
                Explore Interventional Radiology
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {irWhyChooseUs.map(({ Icon, title, text }) => (
                <article
                  key={title}
                  className={`${cardEffects.card} rounded-2xl border border-[var(--line)] bg-background p-6 transition hover:border-primary/40`}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--accent-soft)] text-primary">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h4 data-card-text className="mt-4 text-[17px] font-semibold text-[var(--ink)]">
                    {title}
                  </h4>
                  <p data-card-text className="mt-2 text-[14px] leading-[1.6] text-[var(--muted)]">
                    {text}
                  </p>
                </article>
              ))}

              <article className="flex flex-col justify-between rounded-2xl border border-primary/20 bg-gradient-to-br from-primary to-[var(--brand-brown-hover)] p-6 text-primary-foreground shadow-[0_14px_34px_rgba(103,77,31,0.18)]">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-secondary">
                    CLINICAL SPECIALTIES
                  </span>
                  <h4 className="mt-2 text-[19px] font-semibold leading-[1.3] !text-primary-foreground">
                    Six specialized interventional areas under one roof.
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {specializedProcedureCategories.map((area) => (
                      <Link
                        key={area.id}
                        href={`/interventional-radiology?area=${area.id}`}
                        className="rounded-full border border-secondary/30 bg-primary-foreground/10 px-2.5 py-1 text-[11.5px] font-medium !text-secondary transition hover:bg-secondary hover:!text-primary"
                      >
                        {area.id === "non-vascular" ? "Non-Vascular" : area.title}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-primary-foreground/15">
                  <ActionButton
                    scan="Guided FNAC / Biopsy"
                    className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-[13px] font-semibold !text-primary transition hover:bg-background"
                  >
                    Book IR Consultation
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </ActionButton>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className={`${common.wrap} ${about.history}`} aria-labelledby="about-history-title" id="our-story">
        <div className={about.facts}>
          <div><strong>2018</strong><span>Founded in Malappuram</span></div>
          <div><strong>Medimall</strong><span>Second-floor centre</span></div>
          <div><strong>Local care</strong><span>Rooted in Malappuram</span></div>
          <div><strong>One focus</strong><span>People at the centre of care</span></div>
        </div>
        <div className={about.historyGrid}>
          <Reveal><p className={about.label}>OUR BEGINNINGS. OUR CONTINUING PURPOSE.</p><h2 id="about-history-title">Since 2018.<br /><span>Setting a new standard in care.</span></h2><p>Global Scans was founded with a vision to make reliable, accessible, and high-quality diagnostic and interventional radiology services available to the community. Beginning with ultrasound and CT, the centre has grown to pioneer minimally invasive, image-guided treatments that offer safer, faster alternatives to traditional surgery.</p><p>{clinicIdentity.aboutCommitment}</p></Reveal>
          <ol className={about.historyTimeline}>
            <li><span>2018 · THE BEGINNING</span><h3>A local diagnostic centre</h3><p>Dr Nisar’s Global Scans & Diagnostic Centre opens with ultrasound and CT scan services in Malappuram.</p></li>
            <li><span>BUILDING OUR CAPABILITIES</span><h3>Diagnostics &amp; interventional care</h3><p>Expanding to include 1.5T MRI, 128-slice CT, mammography, digital X-ray, echocardiography, and minimally invasive image-guided procedures.</p></li>
            <li><span>TODAY · MEDIMALL, MALAPPURAM</span><h3>Accessible across the Malabar region</h3><p>From our centre on Valiyavaramba Road, we serve patients across Malappuram and Malabar with early accurate diagnosis and minimally invasive care.</p></li>
          </ol>
        </div>
      </section>
      <section id="our-purpose" className={`${styles.manifesto} ${about.manifesto}`}><div className={`${common.wrap} ${styles.manifestoGrid}`}><div className={about.purposeAside}>
          <p className={styles.label}>MISSION &amp; VISION</p>
          <div className={about.careMotif} aria-hidden="true">
            <span className={about.orbitOne} /><span className={about.orbitTwo} /><span className={about.orbitThree} />
            <span className={about.orbitDot} /><span className={about.careCore}><HeartHandshake size={44} strokeWidth={1.1} /></span>
            <span className={about.careTag}>Access for all.</span>
          </div>
          <div className={about.purposeCaption}><span>OUR PURPOSE</span><strong>Early accurate diagnosis.<br />Minimally invasive treatments.</strong></div>
        </div><Reveal>
          <p className={styles.label}>OUR MISSION</p>
          <h2>{clinicIdentity.mission}</h2>
          <p className={styles.label} style={{ marginTop: "36px" }}>OUR VISION</p>
          <p className={styles.body} style={{ fontSize: "clamp(20px, 2vw, 26px)", lineHeight: 1.5, color: "#46553a" }}>{clinicIdentity.vision}</p>
        </Reveal></div></section>
      <section className={`${common.wrap} ${about.commitments}`} aria-labelledby="about-care-title" id="our-care">
        <Reveal className={about.intro}><div><p className={about.label}>OUR COMMITMENT TO EXCELLENCE</p><h2 id="about-care-title">Trust begins with people.<br /><span>And care in the details.</span></h2></div><p>We believe in delivering high-quality, evidence-based medical care that prioritizes patient well-being—integrating innovation, expertise, and compassionate care across both diagnostic imaging and minimally invasive interventional radiology.</p></Reveal>
        <div className={about.valueGrid}>{commitments.map(({ Icon, title, text }, index) => <article className={`${about.valueCard} ${cardEffects.card}`} key={title}><div className={about.valueTop}><span className={about.icon}><Icon size={28} strokeWidth={1.4} aria-hidden="true" /></span><span data-card-text>0{index + 1}</span></div><h3 data-card-text>{title}</h3><p data-card-text>{text}</p></article>)}</div>
      </section>
      <section className={`${common.wrap} ${styles.aboutChapters}`}>
        <div><p className={styles.label}>OUR APPROACH</p><h2 className={styles.heading}>Clarity.<br />Consideration.<br /><span>Connection.</span></h2></div>
        <div>{[["A clear purpose", "To support early accurate diagnosis and minimally invasive treatment planning, keeping a clear connection between your imaging, procedure, and doctor consultation."],["A considered experience", "Time for questions and guidance through your visit. Clear information on preparation, sedation or local care, appointments, pricing, and collecting your report."],["A local connection", "Located at Medimall on Valiyavaramba Road, Down Hill, Malappuram—making advanced diagnostic and interventional radiology care accessible across Malabar."]].map(([title,copy]) => <Reveal className={styles.aboutChapter} key={title}><h3>{title}</h3><p>{copy}</p></Reveal>)}</div>
      </section>
      <section className={`${common.wrap} ${styles.teamChapter} ${about.team}`}><div className={styles.teamPhoto}><Image src="/images/team.webp" alt="The Global Scans team together at reception" fill sizes="(max-width: 700px) 100vw, 65vw" /></div><Reveal className={styles.teamCopy}><p className={styles.label}>CARE TAKES PEOPLE</p><h2 className={styles.heading}>Many roles.<br />A shared purpose.</h2><p className={styles.body}>From your first hello to the guidance around your examination, our people shape the experience.</p><Link href="/facility" className={common.inlineLink}>Get to know our centre</Link></Reveal></section>
    </>
  );
}
