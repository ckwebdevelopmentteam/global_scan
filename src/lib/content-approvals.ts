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
export const approvedDoctors: ApprovedDoctor[] = [];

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
