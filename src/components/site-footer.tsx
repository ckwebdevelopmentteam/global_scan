import { Brand } from "./brand";
import { ActionButton } from "./site-actions";
import { clinic, catalogueServices } from "@/lib/clinic";

export function SiteFooter() {
  return (
      <footer id="site-footer" className="site-footer home-footer">
        <div className="shell">
          <div className="footer-top">
            <div className="footer-brand">
              <Brand />
              <p>
                Transforming healthcare through innovation.
                <br />Early accurate diagnosis &amp; minimally invasive care.
              </p>
              <span>Malappuram, Kerala, India</span>
            </div>
            <nav aria-label="Services">
              <h3>Diagnostic &amp; IR services</h3>
              {catalogueServices.map((s) => (
                <a href={`/services#${s.id}`} key={s.id}>
                  {s.name}
                </a>
              ))}
              <a href="/interventional-radiology">Interventional Radiology</a>
              <a href="/interventional-radiology#procedure-guides">Procedure Guides</a>
            </nav>
            <nav aria-label="Patient resources">
              <h3>For patients</h3>
              <ActionButton className="footer-link">Request an Appointment</ActionButton>
              <ActionButton action="pricing" className="footer-link">
                Scans & pricing
              </ActionButton>
              <a href="/#patient-resources">Your visit</a>
              <a href="/#faq">Scan preparation & reports</a>
              <a href={clinic.telephone}>Patient assistance</a>
              <ActionButton action="privacy" className="footer-link">
                Privacy & patient information
              </ActionButton>
            </nav>
            <nav aria-label="Clinic information">
              <h3>Get in touch</h3>
              <a href={clinic.telephone}>{clinic.phone}</a>
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              <a href="/#referrals">For referring doctors</a>
              <a href="/about">About Global Scans</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Dr Nisar’s Global Scans & Diagnostic
              Centre.
            </span>
          </div>
        </div>
      </footer>
  );
}
