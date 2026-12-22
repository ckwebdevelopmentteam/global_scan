export const clinic = {
  name: "Dr Nisar’s Global Scans & Diagnostic Centre",
  phone: "+91 9745 20 10 05",
  telephone: "tel:+919745201005",
  email: "globalscansmlp@gmail.com",
  address:
    "Second Floor, Medimall, Valiyavaramba Road, Down Hill P.O, Malappuram, Kerala 676519",
  maps: "https://www.google.com/maps/search/?api=1&query=Dr+Nisars+Global+Scans+Medimall+Malappuram",
  serviceHours: "24/7 service",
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

// The full catalogue shares the approved diagnostic service list.
export const catalogueServices = services;

export const faqs = [
  { question: "How much does my scan cost?", answer: "Charges depend on the examination on your referral. Contact our team for a quote and confirm what is included before requesting an appointment." },
  { question: "Do I need an appointment?", answer: "Please contact the team before travelling to confirm examination availability. An online enquiry is a request; your appointment is confirmed only when the clinic responds." },
  { question: "What documents should I bring?", answer: "Bring your referral and relevant previous reports or images. Ask the team whether anything else is needed for your examination." },
  { question: "How should I prepare for my scan?", answer: "Preparation depends on your examination. Obtain the clinic’s instructions before your visit, including any guidance about food, fluids or medicines. Follow the instructions given for your appointment." },
  { question: "When can I collect my report?", answer: "Report timing varies by examination. The team will confirm the expected collection time for your visit." },
  { question: "How can I access my reports?", answer: "Contact the clinic to confirm how your report will be provided or collected. This website does not provide access to patient reports." },
];

export function whatsappUrl(scan = "Not sure — please guide me", date = "", doctor = "", details?: { name: string; phone: string; type: string; time: string }) {
  const message = `Hello Global Scans, I would like to enquire about a booking.${details ? `\nName: ${details.name}\nWhatsApp number: ${details.phone}\nBooking type: ${details.type === "appointment" ? "Doctor consultation" : "Scan / imaging service"}` : ""}${doctor ? `\nDoctor: ${doctor}` : ""}${scan ? `\nScan: ${scan}` : ""}${date ? `\nPreferred date: ${date}` : ""}${details?.time ? `\nPreferred time: ${details.time}` : ""}\nPlease confirm availability, pricing, and preparation instructions.`;
  return `https://wa.me/919745201005?text=${encodeURIComponent(message)}`;
}
