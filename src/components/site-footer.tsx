import { Brand } from "./brand";
import { ActionButton } from "./site-actions";
import { clinic, services } from "@/lib/clinic";

export function SiteFooter() {
  return (
      <footer id="site-footer" className="site-footer home-footer">
        <div className="shell">
          <div className="footer-top">
            <div className="footer-brand">
              <Brand />
              <p>
                Precision imaging.
                <br />A more human experience.
              </p>
              <span>Malappuram, Kerala, India</span>
            </div>
            <nav aria-label="Services">
              <h3>Our services</h3>
              {services.map((s) => (
                <ActionButton scan={s.name} className="footer-link" key={s.id}>
                  {s.name}
                </ActionButton>
              ))}
            </nav>
            <nav aria-label="Patient resources">
              <h3>For patients</h3>
              <ActionButton className="footer-link">Schedule a Visit</ActionButton>
              <ActionButton action="pricing" className="footer-link">
                Scans & pricing
              </ActionButton>
              <a href="/#patient-resources">Your visit</a>
              <a href="/#faq">FAQs</a>
              <ActionButton action="privacy" className="footer-link">
                Privacy & patient information
              </ActionButton>
            </nav>
            <nav aria-label="Clinic information">
              <h3>Get in touch</h3>
              <a href={clinic.telephone}>{clinic.phone}</a>
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              <a href="/contact">Find the centre</a>
              <a href="/#referrals">For referring doctors</a>
              <a href="/about">About Global Scans</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Dr Nisar’s Global Scans & Diagnostic
              Centre.
            </span>
            <span className="footer-credit">Designed and developed by Thynck Growth Hub LLP / CK Creatives</span>
            <span className="footer-mobile-credit">Designed and developed by Thynck Growth Hub LLP / CK Creatives © {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
  );
}
