"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Check,
  CalendarDays,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { LayoutGroup } from "framer-motion";
import { Tab } from "@/components/ui/pricing-tab";
import { clinic, services, whatsappUrl } from "@/lib/clinic";
import { Button, type ButtonVariant } from "./button";

type Action = "booking" | "pricing" | "privacy" | "packages";
type ModalState = { action: Action; scan?: string; doctor?: string } | null;
const ActionContext = createContext<(state: ModalState) => void>(() => {});

export function ActionButton({
  action = "booking",
  scan,
  doctor,
  label,
  children,
  className = "button button-dark",
  variant = "default",
}: {
  action?: Action;
  scan?: string;
  doctor?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
}) {
  const open = useContext(ActionContext);
  return (
    <Button
      type="button"
      aria-label={label}
      className={className}
      variant={variant}
      onClick={() => open({ action, scan, doctor })}
    >
      {children}
    </Button>
  );
}

export function SiteActions({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState>(null);
  const [scan, setScan] = useState("");
  const [date, setDate] = useState("");
  const [bookingType, setBookingType] = useState("scan");
  const [doctor, setDoctor] = useState("");
  const [today, setToday] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => {
    dialog.current?.close();
    setState(null);
  };
  useEffect(() => {
    if (state) {
      setScan(state.scan ?? "");
      setDate("");
      setBookingType(state.doctor ? "appointment" : "scan");
      setDoctor(state.doctor ?? "");
      const now = new Date();
      setToday(
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      );
      dialog.current?.showModal();
    }
  }, [state]);
  useEffect(() => {
    if (!state) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [state]);
  const titles = {
    booking: "Your next step, made simple.",
    pricing: "Clarity on costs, too.",
    privacy: "Your information matters.",
    packages: "Screening, considered carefully.",
  };
  return (
    <ActionContext.Provider value={setState}>
      {children}
      <dialog
        ref={dialog}
        className={`action-dialog${state?.action === "booking" ? " booking-dialog" : ""}`}
        aria-labelledby="action-title"
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {state && (
          <div className="dialog-inner">
            <button
              className="dialog-close"
              onClick={close}
              aria-label="Close dialog"
            >
              <X size={23} />
            </button>
            {state.action === "booking" && <div className="booking-emblem"><CalendarDays size={23} strokeWidth={1.5} /></div>}
            <span className="eyebrow">
              GLOBAL SCANS /{" "}
              {state.action === "booking"
                ? "APPOINTMENTS"
                : state.action.toUpperCase()}
            </span>
            <h2 id="action-title">{titles[state.action]}</h2>
            {state.action === "booking" && (
              <>
                <p>
                  Share your details and preferred visit time. Our team will confirm availability and help you prepare.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fields = new FormData(e.currentTarget);
                    window.open(
                      whatsappUrl(bookingType === "scan" ? scan || undefined : "", date, bookingType === "appointment" ? doctor || "No preference" : "", {
                        name: String(fields.get("name") ?? "").trim(),
                        phone: String(fields.get("phone") ?? "").trim(),
                        type: bookingType,
                        time: String(fields.get("time") ?? ""),
                      }),
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                >
                  <div className="booking-contact-fields"><div>
                  <label htmlFor="booking-name">Full name</label>
                  <input id="booking-name" name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} pattern={".*\\S.*"} />
                  </div><div>
                  <label htmlFor="booking-phone">WhatsApp number</label>
                  <input id="booking-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. +91 98765 43210" required pattern={"\\+?[0-9\\s\\-\\(\\)]{7,20}"} title="Enter a valid phone number, including country code if needed." />
                  </div></div>
                  <LayoutGroup id="booking-type">
                    <div className="booking-tabs" role="group" aria-label="Booking type">
                      {[{ value: "scan", text: "Book an appointment" }, { value: "appointment", text: "Doctor appointment" }].map((option) => (
                        <Tab key={option.value} text={option.text} selected={bookingType === option.value} setSelected={() => setBookingType(option.value)} className="booking-tab" />
                      ))}
                    </div>
                  </LayoutGroup>
                  {bookingType === "scan" ? (
                    <>
                      <label htmlFor="booking-scan">Select a service</label>
                      <div className="select-wrap">
                        <select id="booking-scan" value={scan} onChange={(e) => setScan(e.target.value)} required>
                          <option value="" disabled>Select your scan</option>
                          {services.map((service) => <option key={service.id}>{service.name}</option>)}
                        </select>
                        <ChevronDown size={17} />
                      </div>
                    </>
                  ) : (
                    <>
                      <label htmlFor="booking-doctor">Doctor preference</label>
                      <div className="select-wrap">
                        <select id="booking-doctor" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                          <option value="">No preference</option>
                          {["Dr. Abdunnisar M", "Dr. CA Kadheeja", "Dr. Hijaz Aslam Elayedath", "Dr. Husna Ahammed PC"].map((name) => <option key={name}>{name}</option>)}
                        </select>
                        <ChevronDown size={17} />
                      </div>
                    </>
                  )}
                  <div className="booking-schedule">
                    <div>
                      <label htmlFor="booking-date">Preferred date</label>
                      <input type="date" id="booking-date" name="date" min={today} value={date} onChange={(e) => {
                        const value = e.target.value;
                        const isSunday = value !== "" && new Date(`${value}T12:00:00`).getDay() === 0;
                        e.target.setCustomValidity(isSunday ? "The clinic is closed on Sundays. Please choose Monday to Saturday." : "");
                        setDate(value);
                      }} aria-describedby="booking-hours" required />
                    </div>
                    <div>
                      <label htmlFor="booking-time">Preferred time</label>
                      <div className="select-wrap">
                        <select id="booking-time" name="time" defaultValue="" required>
                          <option value="" disabled>Select a time</option>
                          {Array.from({ length: 16 }, (_, index) => {
                            const hour = 9 + Math.floor(index / 2);
                            const minute = index % 2 === 0 ? "00" : "30";
                            const time = `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
                            return <option key={time} value={time}>{time}</option>;
                          })}
                        </select>
                        <ChevronDown size={17} />
                      </div>
                    </div>
                  </div>
                  <p id="booking-hours" className="form-note" role="status">
                    {date && new Date(`${date}T12:00:00`).getDay() === 0
                      ? "Closed on Sundays. Please choose Monday to Saturday."
                      : "Monday–Saturday, 9:00 AM–4:30 PM. Sunday closed."}
                  </p>
                  <p className="form-note">
                    <ShieldCheck size={17} />
                    Your details will be included in a WhatsApp message to Global Scans. You can review it before sending.
                  </p>
                  <button className="button button-dark" type="submit">
                    <MessageCircle size={18} />
                    Continue on WhatsApp
                  </button>
                </form>
                <p className="dialog-footnote">
                  An enquiry is not a confirmed appointment. Prefer a call?{" "}
                  <a href={clinic.telephone}>{clinic.phone}</a>
                </p>
              </>
            )}
            {state.action === "pricing" && (
              <>
                <p>
                  Pricing depends on the examination and your referral. Ask our
                  team for a quote before booking.
                </p>
                <div className="draft-label">
                  PRICE LIST · PENDING CLINIC CONFIRMATION
                </div>
                <div className="price-list">
                  {services.map((s) => (
                    <div key={s.id}>
                      <span>{s.name}</span>
                      <span>To be confirmed</span>
                    </div>
                  ))}
                </div>
                <button
                  className="button button-dark"
                  onClick={() => setState({ action: "booking" })}
                >
                  Enquire about a scan
                </button>
              </>
            )}
            {state.action === "privacy" && (
              <>
                <p>
                  This website preview does not store patient information or
                  medical records. Appointment enquiries open WhatsApp only when
                  you choose to continue.
                </p>
                <ul className="privacy-points">
                  <li>
                    <Check size={17} />
                    No patient account or report uploads in this preview.
                  </li>
                  <li>
                    <Check size={17} />
                    No analytics or marketing trackers have been added.
                  </li>
                  <li>
                    <Check size={17} />
                    Your scan selection stays in the page until you choose to
                    share it.
                  </li>
                </ul>
                <div className="notice">
                  <strong>Privacy policy · clinic approval pending</strong>
                  <p>
                    The final policy, data retention terms, and secure report
                    provider must be confirmed before patient services launch.
                  </p>
                </div>
                <a href={`mailto:${clinic.email}`} className="text-link">
                  Contact the clinic about privacy
                </a>
              </>
            )}
            {state.action === "packages" && (
              <>
                <div className="draft-label">
                  ILLUSTRATIVE PACKAGE STRUCTURE
                </div>
                <p>
                  Package names, included tests, suitability, and prices require
                  confirmation. No screening package is available to purchase
                  through this preview.
                </p>
                <div className="notice">
                  <strong>Start with a conversation</strong>
                  <p>
                    Your clinician can advise which investigations, if any, fit
                    your needs. Speak with the clinic to ask about currently
                    available services.
                  </p>
                </div>
                <a className="button button-dark" href={clinic.telephone}>
                  <Phone size={17} />
                  Ask about screening options
                </a>
              </>
            )}
          </div>
        )}
      </dialog>
    </ActionContext.Provider>
  );
}
