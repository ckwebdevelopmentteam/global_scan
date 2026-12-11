import Image from "next/image";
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
        <section className="section specialists-section shell" id="specialists">
          <div className="specialists-layout">
            <div className="specialists-copy" data-reveal>
              <span className="eyebrow">THE PEOPLE BEHIND THE PICTURE</span>
              <h2>
                Technology sees.
                <br />
                <span>Expertise understands.</span>
              </h2>
              <p>
                Good imaging is only part of the story. Meet the people who
                bring clinical perspective and care to the process.
              </p>
              <div className="specialist-profile">
                <span className="profile-role">CLINICAL PROFILE · PREVIEW</span>
                <h3>Dr. Abdunnisar M</h3>
                <p>
                  Qualifications & registration: <span>to be confirmed</span>
                </p>
                <p>
                  Specialist interests: <span>to be confirmed</span>
                </p>
                <span className="profile-note">
                  Name appears on the existing clinic website. Profile and
                  portrait identification await clinic approval.
                </span>
              </div>
              <a href={clinic.telephone} className="text-link">
                Ask about our radiology team
                <Plus size={16} />
              </a>
            </div>
            <div className="specialists-portraits" data-reveal>
              <div className="lead-portrait">
                <Image
                  src="/images/care.webp"
                  alt="Clinical portrait from the existing Global Scans website; identity pending confirmation"
                  fill
                  sizes="(max-width: 800px) 70vw, 33vw"
                />
              </div>
              <div className="team-portrait">
                <Image
                  src="/images/team.webp"
                  alt="The Global Scans clinic team in the reception area"
                  fill
                  sizes="(max-width: 800px) 55vw, 24vw"
                />
                <span>THE GLOBAL SCANS TEAM</span>
              </div>
            </div>
          </div>
        </section>

        <section className="packages-section" id="packages">
          <div className="shell packages-layout">
            <div data-reveal>
              <span className="eyebrow">SCREENING & HEALTH PACKAGES</span>
              <h2>
                A considered look
                <br />
                <span>at your health.</span>
              </h2>
              <p>
                Ask your clinician which investigations are right for you.
                Explore the structure of our upcoming package information.
              </p>
              <span className="draft-label">
                PACKAGE INFORMATION · PREVIEW ONLY
              </span>
            </div>
            <div className="package-list" data-reveal>
              {["Preventive screening", "Women’s health", "Heart health"].map(
                (name) => (
                  <div className="package-row" key={name}>
                    <div>
                      <h3>{name}</h3>
                      <p>Tests, suitability & inclusions to be confirmed</p>
                    </div>
                    <div>
                      <span className="package-price">Pricing pending</span>
                      <ActionButton
                        action="packages"
                        className="package-button"
                      >
                        View preview
                        <Plus size={16} />
                      </ActionButton>
                    </div>
                  </div>
                ),
              )}
              <p className="package-note">
                Illustrative categories. Package availability is not yet
                confirmed.
              </p>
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
              <span className="eyebrow">FOR REFERRING CLINICIANS</span>
              <h2>
                Better information.
                <br />A more connected care journey.
              </h2>
              <p>
                Contact our team about scan availability, referral requirements,
                and report coordination.
              </p>
            </div>
            <a
              className="button button-outline"
              href={`mailto:${clinic.email}?subject=Clinician%20referral%20enquiry`}
            >
              Discuss a patient referral
            </a>
          </div>
        </section>

        <section className="section faq-section shell" id="faq">
          <div className="faq-layout">
            <div data-reveal>
              <span className="eyebrow">A LITTLE MORE CLARITY</span>
              <h2>
                Good questions.
                <br />
                <span>Clear next steps.</span>
              </h2>
              <p>Everything starts with feeling informed.</p>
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
