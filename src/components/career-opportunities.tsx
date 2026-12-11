import { ArrowDownRight, ArrowUpRight, FileText, HeartPulse, MapPin, Plus, ScanLine, Stethoscope } from "lucide-react";
import { careerRoles } from "@/lib/careers";
import { clinic } from "@/lib/clinic";
import common from "./inner-pages.module.css";
import styles from "./career-opportunities.module.css";

const roles = [
  { Icon: Stethoscope, field: "CLINICAL EXPERTISE", intro: "Bring your radiology experience into a team focused on clear imaging and considerate patient care." },
  { Icon: ScanLine, field: "IMAGING & TECHNOLOGY", intro: "Bring your technical skills and attention to detail to the experience around every examination." },
  { Icon: HeartPulse, field: "PATIENT CARE", intro: "Bring your nursing experience and a reassuring approach to supporting people through their visit." },
  { Icon: FileText, field: "REPORTING & COORDINATION", intro: "Bring your transcription skills and a careful eye for detail to the diagnostic reporting process." },
];

export function CareerOpportunities() {
  return (
    <section className={`${common.wrap} ${styles.section}`} id="open-roles" aria-labelledby="open-roles-title">
      <div className={styles.board}>
        <div className={styles.editorial}>
          <p className={styles.eyebrow}>YOUR NEXT CHAPTER</p>
          <h2 id="open-roles-title">A place for<br />your skills.<br /><span>A purpose<br />to share.</span></h2>
          <p className={styles.intro}>Different roles. One team.<br />Find where you belong at Global Scans.</p>
          <div className={styles.count}><strong>{String(careerRoles.length).padStart(2, "0")}</strong><span>OPPORTUNITIES<br />TO MAKE A DIFFERENCE</span><ArrowDownRight size={36} strokeWidth={1} aria-hidden="true" /></div>
          <div className={styles.editorialFooter}><MapPin size={15} aria-hidden="true" /><span>Malappuram, Kerala</span><span className={styles.dot} />Full time</div>
        </div>
        <div className={styles.list}>
          <div className={styles.listHeader}><span>FIND YOUR ROLE</span><span>SELECT TO EXPLORE <ArrowDownRight size={14} aria-hidden="true" /></span></div>
          {careerRoles.map((role, index) => {
            const { Icon, field, intro } = roles[index];
            const href = `mailto:${clinic.email}?subject=${encodeURIComponent(`Application — ${role.title}`)}&body=${encodeURIComponent(`Hello Global Scans team,\n\nI would like to apply for the ${role.title} role in ${role.location}.\n\nName:\nPhone:\nQualifications:\nExperience:\n\nI will attach my CV before sending.\n\nThank you.`)}`;
            return <details key={role.title} className={styles.role} name="career-opportunity" open={index === 0}>
              <summary><span className={styles.number}>0{index + 1}</span><span className={styles.roleHeading}><span>{field}</span><strong>{role.title}</strong></span><span className={styles.expand}><Plus size={21} strokeWidth={1.4} aria-hidden="true" /></span></summary>
              <div className={styles.roleBody}><div className={styles.description}><span className={styles.icon}><Icon size={26} strokeWidth={1.3} aria-hidden="true" /></span><p>{intro}</p></div><div className={styles.roleFooter}><span><MapPin size={14} aria-hidden="true" />{role.location}<i />{role.employmentType}</span><a data-site-button href={href} aria-label={`Apply by email for ${role.title}`}>Apply for this role <ArrowUpRight size={16} aria-hidden="true" /></a></div></div>
            </details>;
          })}
          <div className={styles.help}><p>Something you’d like to ask?</p><a href={clinic.telephone}>Talk to our team <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
      </div>
    </section>
  );
}
