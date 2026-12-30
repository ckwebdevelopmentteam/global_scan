// Publish only after the clinic has approved the content and its associated media.
// See CONTENT-APPROVALS.md for the source audit and outstanding approvals.
export type ApprovedDoctor = {
  name: string;
  image: string;
  qualifications: string;
  role: string;
  speciality: string;
  experience: string;
};
export const approvedDoctors: ApprovedDoctor[] = [
  {
    name: "Dr. Abdunnisar M",
    image: "abdunnisar",
    qualifications: "MBBS, MD, RD, EBIR",
    role: "Senior Consultant",
    speciality: "Vascular & Interventional Radiology",
    experience: "",
  },
  {
    name: "Dr. CA Kadheeja",
    image: "kadheeja",
    qualifications: "MBBS, MD, RD, DNB",
    role: "Senior Consultant",
    speciality: "Radiology",
    experience: "",
  },
  {
    name: "Dr. Hijaz Aslam Elayedath",
    image: "hijaz",
    qualifications: "MBBS, MD, RD",
    role: "Consultant Radiologist",
    speciality: "Radiology",
    experience: "",
  },
  {
    name: "Dr. Husna Ahammed PC",
    image: "husna",
    qualifications: "MBBS, MD, DNB",
    role: "Consultant",
    speciality: "Radiology",
    experience: "",
  },
];

export type ApprovedProcedure = { name: string; description: string; href: string };
export const approvedInterventionalProcedures: ApprovedProcedure[] = [
  {
    name: "Guided FNAC / Biopsy",
    description:
      "Image-guided tissue sampling using ultrasound or CT for high accuracy, minimal discomfort, and early diagnosis.",
    href: "/interventional-radiology?procedure=guided-fnac-biopsy#procedure-guides",
  },
  {
    name: "Thyroid Nodule Ablation",
    description:
      "Non-surgical MWA or RFA treatment to shrink benign thyroid nodules while preserving normal thyroid function.",
    href: "/interventional-radiology?procedure=thyroid-nodule-ablation#procedure-guides",
  },
  {
    name: "Vacuum-Assisted Breast Biopsy (VABB)",
    description:
      "Outpatient, stitch-free removal of small benign breast lesions under ultrasound, stereotactic, or MRI guidance.",
    href: "/interventional-radiology?procedure=vacuum-assisted-breast-biopsy#procedure-guides",
  },
  {
    name: "Varicose Vein EVLA & Glue Treatment",
    description:
      "Endovenous Laser Ablation and Cyanoacrylate Glue closure to seal varicose veins without major surgery.",
    href: "/interventional-radiology?procedure=evla-glue-treatment#procedure-guides",
  },
  {
    name: "Uterine Fibroid Embolization (UFE)",
    description:
      "Uterus-preserving treatment for fibroids and adenomyosis that relieves symptoms with a 1–2 week recovery.",
    href: "/interventional-radiology?procedure=uterine-fibroid-embolization#procedure-guides",
  },
  {
    name: "Prostatic Artery Embolization (PAE)",
    description:
      "Non-surgical alternative to TURP for benign prostatic hyperplasia (BPH) that preserves function and speeds recovery.",
    href: "/interventional-radiology?procedure=prostatic-artery-embolization#procedure-guides",
  },
];

export type ApprovedTestimonial = {
  title: string;
  copy: string;
  image: string;
  alt: string;
  topic: string;
  patientName: string;
};
export const approvedTestimonials: ApprovedTestimonial[] = [];
