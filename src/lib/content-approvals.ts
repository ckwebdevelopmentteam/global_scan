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
export const approvedInterventionalProcedures: ApprovedProcedure[] = [];

export type ApprovedTestimonial = {
  title: string;
  copy: string;
  image: string;
  alt: string;
  topic: string;
  patientName: string;
};
export const approvedTestimonials: ApprovedTestimonial[] = [];
