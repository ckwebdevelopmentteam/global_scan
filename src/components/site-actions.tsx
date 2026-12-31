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
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { LayoutGroup } from "motion/react";
import { Tab } from "@/components/ui/pricing-tab";
import { CustomSelect } from "@/components/ui/custom-select";
import { clinic, catalogueServices as services, whatsappUrl } from "@/lib/clinic";
import {
  detailedProcedures,
  interventionalServiceAreas,
} from "@/lib/interventional";
import { approvedDoctors } from "@/lib/content-approvals";
import { Button, type ButtonVariant } from "./button";

const irProcedureOptions = Array.from(
  new Set([
    ...detailedProcedures.map((proc) => proc.name),
    ...interventionalServiceAreas.flatMap((area) =>
      area.procedures.map((proc) => proc.name),
    ),
  ]),
).map((name) => ({ value: name, label: name }));

type Action = "booking" | "pricing" | "privacy" | "packages";
type ModalState = { action: Action; scan?: string; doctor?: string; bookingType?: "scan" | "appointment" } | null;
const ActionContext = createContext<(state: ModalState) => void>(() => {});

export function ActionButton({
  action = "booking",
  scan,
  doctor,
  bookingType,
  label,
  children,
  className = "button button-dark",
  variant = "default",
}: {
  action?: Action;
  scan?: string;
  doctor?: string;
  bookingType?: "scan" | "appointment";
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
      onClick={() => open({ action, scan, doctor, bookingType })}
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
      setBookingType(state.bookingType ?? (state.doctor ? "appointment" : "scan"));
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
    booking: "Request an appointment.",
    pricing: "Enquire about examination charges.",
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
                  Share your details and preferred visit time. This is an appointment enquiry; the clinic will contact you to confirm availability.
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
                      {[{ value: "scan", text: "Examination enquiry" }, { value: "appointment", text: "Doctor consultation" }].map((option) => (
                        <Tab key={option.value} text={option.text} selected={bookingType === option.value} setSelected={() => setBookingType(option.value)} className="booking-tab" />
                      ))}
                    </div>
                  </LayoutGroup>
                  {bookingType === "scan" ? (
                    <>
                      <label htmlFor="booking-scan">Select a scan or procedure</label>
                      <CustomSelect
                        id="booking-scan"
                        value={scan}
                        onChange={setScan}
                        placeholder="Select your examination or procedure"
                        searchable
                        searchPlaceholder="Search scan or procedure..."
                        required
                        groups={[
                          {
                            label: "Diagnostic Imaging",
                            options: services.map((service) => ({
                              value: service.name,
                              label: service.name,
                            })),
                          },
                          {
                            label: "Interventional Radiology",
                            options: irProcedureOptions,
                          },
                        ]}
                      />
                    </>
                  ) : (
                    <>
                      <label htmlFor="booking-doctor">Doctor preference</label>
                      <CustomSelect
                        id="booking-doctor"
                        value={doctor}
                        onChange={setDoctor}
                        placeholder="No preference"
                        groups={[
                          {
                            options: [
                              { value: "", label: "No preference" },
                              ...approvedDoctors.map(({ name, speciality }) => ({
                                value: name,
                                label: name,
                                description: speciality,
                              })),
                            ],
                          },
                        ]}
                      />
                    </>
                  )}
                  <div className="booking-schedule">
                    <div>
                      <label htmlFor="booking-date">Preferred date</label>
                      <input type="date" id="booking-date" name="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} aria-describedby="booking-hours" required />
                    </div>
                    <div>
                      <label htmlFor="booking-time">Preferred time</label>
                      <CustomSelect
                        id="booking-time"
                        name="time"
                        defaultValue=""
                        placeholder="Select a time"
                        placement="top"
                        required
                        groups={[
                          {
                            options: Array.from({ length: 48 }, (_, index) => {
                              const hour = Math.floor(index / 2);
                              const minute = index % 2 === 0 ? "00" : "30";
                              const time = `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
                              return { value: time, label: time };
                            }),
                          },
                        ]}
                      />
                    </div>
                  </div>
                  <p id="booking-hours" className="form-note" role="status">
                    Preferred times are requests, subject to the clinic’s confirmation.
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
                <p>{state.scan ? `Ask the team for a quote for ${state.scan}.` : "Contact the team with the examination listed on your referral."}</p>
                <a className="text-link" href={`mailto:${clinic.email}?subject=${encodeURIComponent(`Pricing enquiry${state.scan ? ` — ${state.scan}` : ""}`)}`}>Email a pricing enquiry</a>
                <div className="price-list">
                  {services.map((s) => (
                    <div key={s.id}>
                      <span>{s.name}</span>
                      <a href={clinic.telephone} aria-label={`Ask about pricing for ${s.name}`}>Ask the team</a>
                    </div>
                  ))}
                </div>
                <button
                  className="button button-dark"
                  onClick={() => setState({ action: "booking", scan: state.scan })}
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
