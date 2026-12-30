import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Stethoscope,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { ActionButton, SiteActions } from "@/components/site-actions";
import { ScrollMotion } from "@/components/motion";
import { ServiceExplorer } from "@/components/service-explorer";
import { Technology } from "@/components/technology";
import { LocationSection } from "@/components/location-section";
import { QuickActions } from "@/components/quick-actions";
import { CareExperience } from "@/components/care-experience";
import { InterventionalHome } from "@/components/interventional-home";
import { Testimonials } from "@/components/testimonials";
import { Faq1 } from "@/components/ui/faq-1";
import { approvedDoctors } from "@/lib/content-approvals";
import { clinic, faqs } from "@/lib/clinic";

export default function Home() {
  return (
    <SiteActions>
      <ScrollMotion />
      <Header overlay />
      <main id="main" className="home-page">
        <div className="hero-services">
          <Hero />
          <ServiceExplorer />
        </div>

        <QuickActions />

        <Technology />

        <CareExperience />
        <section className="section specialists-section shell" id="specialists" aria-labelledby="specialists-title">
          <div className="specialists-layout">
            <div className="specialists-copy" data-reveal>
              <h2 id="specialists-title">Expertise behind<br /><span>every diagnosis &amp; treatment.</span></h2>
              <p>Board-certified interventional and diagnostic radiologists specially trained in medical imaging and minimally invasive, image-guided procedures across specialties.</p>
              {approvedDoctors.slice(0, 1).map((doctor) => (
                <div className="specialist-profile" key={doctor.name}>
                  <span className="profile-role">{doctor.role}</span><h3>{doctor.name}</h3>
                  <p>{doctor.qualifications}</p><p>{doctor.speciality}</p>{doctor.experience && <p>{doctor.experience}</p>}
                </div>
              ))}
              <Link href="/services#doctor-appointments" className="text-link">
                Meet Our Specialists <Plus size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="specialists-portraits" data-reveal>
              <div className="lead-portrait">
                <Image src="/images/team.webp" alt="The Global Scans clinical team at reception" fill sizes="(max-width: 800px) 90vw, 45vw" />
              </div>
            </div>
          </div>
        </section>

        <InterventionalHome />

        <Testimonials />

        <section className="referrals-band" id="referrals">
          <div className="referrals-section shell" data-reveal>
            <div className="referral-icon">
              <Stethoscope size={30} strokeWidth={1.4} />
            </div>
            <div>
              <h2>
                Supporting better<br />clinical decisions.
              </h2>
              <p>
                Our diagnostic and interventional radiology team is available to consult and manage patients needing specialized imaging or minimally invasive image-guided procedures.
              </p>
            </div>
            <a
              className="button button-outline"
              href={`mailto:${clinic.email}?subject=Clinician%20referral%20enquiry`}
            >
              Connect With Our Radiology Team
            </a>
          </div>
        </section>

        <Faq1
          id="faq"
          title="Before your visit."
          description="Everything starts with feeling informed. Review common questions about diagnostic scans, interventional procedures, preparation, and reports."
          items={faqs}
        />

        <LocationSection />

      </main>
      <SiteFooter />
    </SiteActions>
  );
}
