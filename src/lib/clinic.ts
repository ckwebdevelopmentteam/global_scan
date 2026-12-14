export const clinic = {
  name: "Dr Nisar’s Global Scans & Diagnostic Centre",
  phone: "+91 9745 20 10 05",
  telephone: "tel:+919745201005",
  email: "globalscansmlp@gmail.com",
  address:
    "Second Floor, Medimall, Valiyavaramba Road, Down Hill P.O, Malappuram, Kerala 676519",
  maps: "https://www.google.com/maps/search/?api=1&query=Dr+Nisars+Global+Scans+Medimall+Malappuram",
  source: "https://www.drnhc.com/dngsdc/",
};

export type ScanService = {
  id: string;
  name: string;
  category: string;
  tag: string;
  icon: "scan" | "circle" | "waves" | "heart" | "bone";
  description: string;
  detail: string;
  image?: string;
  alt?: string;
  video?: string;
  videoPoster?: string;
};

export const services: ScanService[] = [
  {
    id: "mri",
    name: "MRI",
    category: "Imaging",
    tag: "1.5 Tesla MRI",
    icon: "scan",
    description: "Detailed imaging. A more informed next step.",
    detail:
      "Detailed imaging with our 1.5 Tesla MRI system, supported by a team that puts your comfort first.",
    image: "/images/mri-brain-scans.png",
    alt: "MRI brain scan montage showing multiple views",
  },
  {
    id: "ct",
    name: "CT Scan",
    category: "Imaging",
    tag: "128-slice CT",
    icon: "circle",
    description: "A different perspective. A clearer picture.",
    detail:
      "Cross-sectional imaging with a 128-slice CT system. Speak with our team about your referral and preparation.",
    image: "/images/ct.webp",
    alt: "CT scanning equipment pictured on the clinic’s existing website",
  },
  {
    id: "ultrasound",
    name: "USG (Ultrasound)",
    category: "Imaging",
    tag: "USG imaging",
    icon: "waves",
    description: "Expert imaging. Personal attention.",
    detail:
      "Ultrasound imaging with experienced professionals who guide you through your appointment.",
    image: "/images/ultrasound.webp",
    alt: "Ultrasound examination pictured on the clinic’s existing website",
  },
  {
    id: "mammography",
    name: "Mammography",
    category: "Women’s health",
    tag: "Digital imaging",
    icon: "heart",
    description: "Dedicated care for women’s health.",
    detail:
      "Digital mammography with attentive support throughout your visit. Contact the clinic to discuss your referral.",
    image: "/images/mammography.webp",
    alt: "Mammography equipment at Global Scans",
  },
  {
    id: "echo",
    name: "Echocardiography (ECHO)",
    category: "Heart health",
    tag: "Heart ultrasound",
    icon: "heart",
    description: "A closer look at your heart.",
    detail:
      "Echocardiography services, with guidance from the clinic team on appointments and preparation.",
    image: "/images/cardiac.webp",
    alt: "Echocardiography image from the existing clinic website",
  },
  {
    id: "xray",
    name: "Digital X-ray",
    category: "Imaging",
    tag: "Digital radiography",
    icon: "bone",
    description: "Essential imaging, made simple.",
    detail:
      "Digital X-ray services with professional technicians and radiologist-reviewed reporting.",
    image: "/images/xray-scan-montage.png",
    alt: "X-ray image montage showing skull, spine and limb views",
  },
];

export const faqs = [
  {
    question: "How much will my scan cost?",
    answer:
      "The price depends on your examination and referral. The price list is awaiting clinic confirmation. Call our team to ask for a quote and clarify what is included before you book.",
  },
  {
    question: "How do I schedule a visit?",
    answer:
      "Choose your scan and send an appointment enquiry on WhatsApp, or call +91 9745 20 10 05. The clinic team will confirm availability, the cost, and any preparation before your visit. Your appointment is confirmed only after the team responds.",
  },
  {
    question: "What should I bring to my appointment?",
    answer:
      "Keep your doctor’s referral, any relevant earlier reports or images, and identification ready. Our team can confirm which documents are needed for your particular scan.",
  },
  {
    question: "Do I need to prepare before my scan?",
    answer:
      "Preparation depends on the scan your doctor has requested. Contact the clinic before your visit for instructions specific to your appointment, including whether any preparation is needed.",
  },
  {
    question: "How long does a scan take?",
    answer:
      "Appointment length varies by scan and any preparation required. The clinic will confirm the expected time for your examination when you enquire. We haven’t added unverified duration estimates to this preview.",
  },
  {
    question: "When will my report be ready?",
    answer:
      "Report availability depends on the examination. The clinic team will explain the expected timeline and how to collect your report when you book or arrive.",
  },
  {
    question: "Where is Global Scans located?",
    answer:
      "You’ll find us on the Second Floor of Medimall, Valiyavaramba Road, Down Hill P.O, Malappuram, Kerala 676519. Use the directions link below to plan your visit, or call our team for help finding us.",
  },
];

export function whatsappUrl(scan = "Not sure — please guide me", date = "", doctor = "", details?: { name: string; phone: string; type: string; time: string }) {
  const message = `Hello Global Scans, I would like to enquire about a booking.${details ? `\nName: ${details.name}\nWhatsApp number: ${details.phone}\nBooking type: ${details.type === "appointment" ? "Doctor consultation" : "Scan / imaging service"}` : ""}${doctor ? `\nDoctor: ${doctor}` : ""}${scan ? `\nScan: ${scan}` : ""}${date ? `\nPreferred date: ${date}` : ""}${details?.time ? `\nPreferred time: ${details.time}` : ""}\nPlease confirm availability, pricing, and preparation instructions.`;
  return `https://wa.me/919745201005?text=${encodeURIComponent(message)}`;
}
