import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Plus,
  Stethoscope,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { BookingCta } from "@/components/booking-cta";
import { ActionButton, SiteActions } from "@/components/site-actions";
import { ScrollMotion } from "@/components/motion";
import { ServiceExplorer } from "@/components/service-explorer";
import { Technology } from "@/components/technology";
import { LocationSection } from "@/components/location-section";
import { QuickActions } from "@/components/quick-actions";
import { CareExperience } from "@/components/care-experience";
import { Testimonials } from "@/components/testimonials";
import { approvedDoctors, approvedInterventionalProcedures } from "@/lib/content-approvals";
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
              <h2 id="specialists-title">Expertise behind<br /><span>every image.</span></h2>
              <p>Meet the radiology specialists responsible for clinical interpretation and diagnostic care.</p>
              {approvedDoctors.slice(0, 1).map((doctor) => (
                <div className="specialist-profile" key={doctor.name}>
                  <span className="profile-role">{doctor.role}</span><h3>{doctor.name}</h3>
                  <p>{doctor.qualifications}</p><p>{doctor.speciality}</p><p>{doctor.experience}</p>
                </div>
              ))}
              <a href={`mailto:${clinic.email}?subject=Meet%20our%20specialists`} className="text-link">
                Meet Our Specialists <Plus size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="specialists-portraits" data-reveal>
              <div className="lead-portrait">
                <Image src="/images/team.webp" alt="The Global Scans clinical team at reception" fill sizes="(max-width: 800px) 90vw, 45vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="packages-section" id="packages" aria-labelledby="interventional-title">
          <div className="shell packages-layout" id="interventional-radiology">
            <div data-reveal>
              <h2 id="interventional-title">Beyond imaging.<br /><span>Towards treatment.</span></h2>
              <p>Discover image-guided interventional radiology procedures and specialised clinical services.</p>
              <a href={`mailto:${clinic.email}?subject=Interventional%20radiology%20enquiry`} className="draft-label">Explore Interventional Radiology</a>
            </div>
            <div className="package-list" data-reveal>
              {approvedInterventionalProcedures.map(({ name, description, href }) => (
                <div className="package-row" key={name}>
                  <div><h3>{name}</h3><p>{description}</p></div>
                  <div><Link href={href} className="package-button" aria-label={`Explore ${name}`}>Explore procedure <Plus size={16} aria-hidden="true" /></Link></div>
                </div>
              ))}
              {approvedInterventionalProcedures.length === 0 && (
                <div className="package-row">
                  <div><h3>Discuss your referral</h3><p>Contact our radiology team to confirm which procedures are available and arrange the appropriate consultation.</p></div>
                  <div><a href={clinic.telephone} className="package-button">Contact the team <Plus size={16} aria-hidden="true" /></a></div>
                </div>
              )}
            </div>
          </div>
        </section>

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
                Connect with our radiology team for referral coordination, examination availability and report-related assistance.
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

        <section className="section faq-section shell" id="faq">
          <div className="faq-layout">
            <div data-reveal>
              <h2>
                Before your scan.
              </h2>

              <a href={clinic.telephone} className="text-link">
                <Phone size={16} />
                Talk to our team
              </a>
            </div>
            <div className="faq-list" data-reveal>
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <Plus size={18} />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <LocationSection />

        <BookingCta />
      </main>
      <SiteFooter />
    </SiteActions>
  );
}
