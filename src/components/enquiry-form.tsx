"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { clinic, catalogueServices as services } from "@/lib/clinic";
import { detailedProcedures } from "@/lib/interventional";
import { careerRoles } from "@/lib/careers";
import styles from "./inner-pages.module.css";
import application from "./career-application.module.css";

export function EnquiryForm({ careers = false }: { careers?: boolean }) {
  const [opened, setOpened] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = careers ? `Career enquiry — ${data.get("interest")}` : `Clinic enquiry — ${data.get("interest")}`;
    const body = `Hello Global Scans team,\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n${careers ? "Area of interest" : "Enquiry about"}: ${data.get("interest")}\n\n${data.get("message")}\n\n${careers ? "I would like to know about suitable opportunities. I can attach my CV to this email." : "Please contact me about my enquiry."}`;
    window.location.href = `mailto:${clinic.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <form className={`${styles.form} ${careers ? application.form : ""}`} onSubmit={submit}>
      <h2>{careers ? "Start a conversation." : "How can we help?"}</h2>
      <p>{careers ? "A few details to help us get to know you." : "Have a question about a scan or your visit? Write to our team."}</p>
      <div className={styles.formFields}>
        <label className={styles.field} htmlFor="enquiry-name">Your name<input id="enquiry-name" name="name" autoComplete="name" required maxLength={100} placeholder="Full name" /></label>
        <label className={styles.field} htmlFor="enquiry-email">Email address<input id="enquiry-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        <label className={styles.field} htmlFor="enquiry-interest">{careers ? "Desired role" : "I’m enquiring about"}<span className={styles.selectWrap}><select id="enquiry-interest" name="interest" required defaultValue=""><option value="" disabled>Select an option</option>{(careers ? [...careerRoles.map((role) => role.title), "Other opportunities"] : ["General enquiry", ...services.map((s) => s.name), ...detailedProcedures.map((p) => p.name), "Interventional Radiology consultation", "Visiting the centre", "Referral coordination"]).map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={17} aria-hidden="true" /></span></label>
        <label className={styles.field} htmlFor="enquiry-message">{careers ? "A little about you" : "Your message"}<textarea id="enquiry-message" name="message" required maxLength={2000} placeholder={careers ? "Your experience, qualifications, and interests…" : "Tell us how we can help…"} /></label>
        <p className={styles.formNote}>{careers ? "This opens a draft in your email app. Attach your CV there and send when you’re ready." : "This opens a draft in your email app. Please leave medical reports and sensitive health information out of this enquiry."}</p>
        <button className={styles.primary} type="submit"><Mail size={17} />Email Us</button>
        {opened && <p className={styles.formStatus} role="status">Your email app should open with your draft. Nothing has been sent yet. If it doesn’t open, email us at <a href={`mailto:${clinic.email}`}>{clinic.email}</a>.</p>}
      </div>
    </form>
  );
}
