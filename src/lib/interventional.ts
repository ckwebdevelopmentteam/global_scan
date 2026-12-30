export type InterventionalProcedureItem = {
  name: string;
  guideId?: string;
};

export type InterventionalCategory = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  procedures: InterventionalProcedureItem[];
};

export type DetailedProcedure = {
  id: string;
  name: string;
  shortName: string;
  category: string;
  summary: string;
  detail: string;
  stepsTitle?: string;
  steps?: string[];
  methods?: {
    title: string;
    points: string[];
  }[];
  advantagesTitle: string;
  advantages: string[];
  closingNote: string;
};

export const clinicIdentity = {
  tagline: "Transforming Healthcare Through Innovation",
  aboutLead:
    "We pioneer minimally invasive, image-guided treatments that offer safer, faster alternatives to traditional surgery.",
  aboutCommitment:
    "Our experienced team is committed to delivering cutting-edge care with compassion, precision, and excellence—setting a new standard in healthcare for our community.",
  mission:
    "To provide early accurate diagnosis and offer minimally invasive treatments for suitable conditions, ensuring optimal patient care and outcomes.",
  vision:
    "To be a globally recognized leader in providing advanced diagnostic and interventional radiology services, ensuring access for all, regardless of socioeconomic status.",
  locationAccessibility:
    "Located in the heart of Malappuram, making advanced diagnostic and interventional radiology care easily accessible to patients across the Malabar region. We look forward to welcoming you and providing expert, minimally invasive care.",
};

export const interventionalOverview = {
  eyebrow: "INTERVENTIONAL RADIOLOGY",
  heading: "Minimally invasive, image-guided treatments.",
  summary:
    "Interventional Radiology is a subspecialty in which both vascular and non-vascular diseases are treated by board-certified interventional radiologists who specialize in minimally invasive, targeted treatments.",
  paragraphs: [
    "Each interventional radiologist is specially trained in medical imaging as well as image-guided procedures, offering in-depth knowledge of the least invasive treatments available alongside diagnostic and clinical experience across all specialties.",
    "Most procedures are performed with local and intravenous sedation, using real-time image guidance including X-ray, fluoroscopy, ultrasound, MRI, and CT.",
    "Many conditions that once required open surgery can now be treated non-surgically with interventional radiology—offering less risk, less pain, and faster recovery time. Our clinic is available to consult and manage patients needing interventional services.",
  ],
  highlights: [
    { label: "Image Guidance", value: "X-ray, Fluoroscopy, Ultrasound, MRI & CT" },
    { label: "Anaesthesia", value: "Local & intravenous sedation for most procedures" },
    { label: "Patient Benefit", value: "Less risk, less pain, and shorter recovery time" },
  ],
};

export const specializedProcedureCategories: InterventionalCategory[] = [
  {
    id: "vascular",
    title: "Vascular",
    tagline: "Restoring blood flow & treating venous disease without open surgery",
    summary:
      "Targeted, catheter-based vascular treatments performed under real-time image guidance to reopen narrowed vessels, prevent clots, and treat varicose veins with minimal recovery time.",
    procedures: [
      { name: "Peripheral Angioplasty & Stenting" },
      { name: "Carotid Stenting" },
      { name: "IVC Filter Placement" },
      { name: "Dialysis AV Fistuloplasty & Central Venoplasty" },
      { name: "Varicose Vein Laser and Glue Treatment", guideId: "evla-glue-treatment" },
    ],
  },
  {
    id: "womens-health",
    title: "Women’s Health",
    tagline: "Uterus-preserving, minimally invasive alternatives to surgery",
    summary:
      "Image-guided embolisation therapies designed to relieve heavy bleeding, pelvic pain, and pressure from fibroids, adenomyosis, and pelvic congestion without removing the uterus.",
    procedures: [
      {
        name: "Uterine Artery Embolisation for Fibroids and Adenomyosis",
        guideId: "uterine-fibroid-embolization",
      },
      { name: "Embolisation for Pelvic Congestion Syndrome" },
    ],
  },
  {
    id: "non-vascular",
    title: "Other Non-Vascular Interventional Procedures",
    tagline: "High-accuracy diagnostic sampling & targeted non-vascular care",
    summary:
      "Outpatient ultrasound and CT-guided tissue sampling and sclerotherapy procedures that deliver high diagnostic precision with minimal discomfort and no major incisions.",
    procedures: [
      { name: "Percutaneous Sclerotherapy for Venous Malformations" },
      { name: "USG / CT Guided Biopsy and FNAC", guideId: "guided-fnac-biopsy" },
      { name: "Renal Biopsy" },
    ],
  },
  {
    id: "thermal-ablations",
    title: "Thermal Ablations",
    tagline: "Shrinking & removing nodules and benign lumps without scars",
    summary:
      "Energy-based Microwave (MWA), Radiofrequency (RFA), and vacuum-assisted techniques that precisely treat thyroid nodules, liver tumours, and benign breast lesions while preserving organ function.",
    procedures: [
      { name: "Thyroid Nodules Ablation", guideId: "thyroid-nodule-ablation" },
      { name: "Liver Tumour Ablation" },
      { name: "Breast Fibroadenoma Ablation", guideId: "vacuum-assisted-breast-biopsy" },
    ],
  },
  {
    id: "mens-health",
    title: "Men’s Health",
    tagline: "Preserving function with safer, faster outpatient options",
    summary:
      "Minimally invasive embolisation and image-guided biopsy procedures for enlarged prostate (BPH), varicocele, and prostate evaluation—reducing complications and recovery downtime.",
    procedures: [
      { name: "Prostatic Artery Embolisation", guideId: "prostatic-artery-embolization" },
      { name: "Varicocele Embolisation" },
      { name: "TRUS Guided Prostate Biopsy" },
    ],
  },
  {
    id: "hepatobiliary",
    title: "Hepatobiliary",
    tagline: "Targeted liver & biliary interventions under fluoroscopic guidance",
    summary:
      "Specialized image-guided hepatobiliary procedures including tumour chemoembolisation, biliary drainage, bleeding control, and transjugular liver biopsy.",
    procedures: [
      { name: "TACE (Transarterial Chemoembolisation)" },
      { name: "PTBD (Percutaneous Transhepatic Biliary Drainage)" },
      { name: "Bleeder Embolisation" },
      { name: "Transjugular Liver Biopsy" },
    ],
  },
];

export const detailedProcedures: DetailedProcedure[] = [
  {
    id: "guided-fnac-biopsy",
    name: "Guided FNAC / Biopsy",
    shortName: "Guided FNAC / Biopsy",
    category: "Non-Vascular Diagnostic Sampling",
    summary:
      "Image-guided Fine Needle Aspiration Cytology (FNAC) and biopsy use Ultrasound (USG) or CT scans to precisely target abnormal tissues for sampling, ensuring accuracy and safety.",
    detail:
      "Performed under real-time ultrasound or CT guidance, image-guided FNAC and biopsy allow accurate tissue sampling without major surgery.",
    advantagesTitle: "Key Benefits",
    advantages: [
      "Minimally Invasive — no major surgery required.",
      "High Accuracy — real-time guidance ensures precise sampling.",
      "Faster Recovery — outpatient procedure with minimal discomfort.",
    ],
    closingNote:
      "Used for diagnosing cancers, infections, and other abnormalities, aiding in early and effective treatment planning.",
  },
  {
    id: "thyroid-nodule-ablation",
    name: "Thyroid Nodule Ablation",
    shortName: "Thyroid Nodule Ablation",
    category: "Thermal Ablations",
    summary:
      "Thyroid Nodule Ablation is a minimally invasive procedure used to treat benign thyroid nodules without surgery, using energy-based techniques such as Microwave Ablation (MWA) or Radiofrequency Ablation (RFA) to shrink or destroy the nodule while preserving thyroid function.",
    detail:
      "Energy-based MWA or RFA targets benign thyroid nodules precisely without large incisions while preserving healthy thyroid function.",
    advantagesTitle: "Key Advantages",
    advantages: [
      "Minimally invasive with no large incisions.",
      "Preserves normal thyroid function.",
      "Quick recovery with minimal downtime.",
      "Effective in reducing nodule size and relieving symptoms.",
    ],
    closingNote:
      "Commonly used for patients with benign thyroid nodules that cause symptoms like compression, discomfort, or cosmetic concerns.",
  },
  {
    id: "vacuum-assisted-breast-biopsy",
    name: "Vacuum-Assisted Breast Biopsy (VABB)",
    shortName: "VABB (Breast Biopsy)",
    category: "Women’s Health & Thermal / Non-Surgical Care",
    summary:
      "VABB is a minimally invasive procedure for removing small benign breast lesions such as fibroadenomas or cystic changes.",
    detail:
      "An outpatient, scar-minimizing alternative to open surgery for complete removal of small benign breast lesions under imaging guidance.",
    stepsTitle: "How it works",
    steps: [
      "A small incision is made, and a vacuum-assisted needle is inserted.",
      "The device gently removes the entire lesion in small fragments without needing surgery.",
      "The procedure is performed under ultrasound, stereotactic, or MRI guidance for precision.",
    ],
    advantagesTitle: "Advantages",
    advantages: [
      "No stitches, minimal scarring — preserves breast aesthetics.",
      "Outpatient procedure — quick recovery, no hospital stay.",
      "Less pain and fewer complications than traditional surgery.",
      "Effective for complete removal of small benign lesions.",
    ],
    closingNote:
      "VABB is an excellent alternative to open surgery for patients seeking a scar-free, minimally invasive solution for benign breast lumps.",
  },
  {
    id: "evla-glue-treatment",
    name: "Endovenous Laser Ablation (EVLA) & Glue Treatment",
    shortName: "Varicose Vein EVLA & Glue",
    category: "Vascular",
    summary:
      "Minimally invasive procedures for treating varicose veins by sealing affected veins, improving blood flow, and reducing symptoms like pain and swelling.",
    detail:
      "Modern non-surgical treatments using laser energy (EVLA/EVLT) or medical-grade venous glue to close varicose veins with minimal discomfort.",
    methods: [
      {
        title: "Endovenous Laser Ablation (EVLA / EVLT)",
        points: [
          "Uses laser energy to heat and close varicose veins.",
          "Done under local anaesthesia with a small catheter insertion.",
          "Veins gradually shrink and are absorbed by the body.",
        ],
      },
      {
        title: "Venous Glue (Cyanoacrylate Closure)",
        points: [
          "Medical-grade glue is injected to seal the vein instantly.",
          "No need for heat or tumescent anaesthesia.",
          "Quick recovery with minimal discomfort.",
        ],
      },
    ],
    advantagesTitle: "Advantages",
    advantages: [
      "Minimally invasive — no large incisions.",
      "Faster recovery — return to normal activities quickly.",
      "Effective & safe — high success rates with minimal pain.",
    ],
    closingNote:
      "Both treatments offer a modern alternative to traditional surgery for painful or unsightly varicose veins.",
  },
  {
    id: "uterine-fibroid-embolization",
    name: "Uterine Fibroid Embolization (UFE)",
    shortName: "Uterine Fibroid Embolization (UFE)",
    category: "Women’s Health",
    summary:
      "Uterine Fibroid Embolization (UFE), also known as Uterine Artery Embolization (UAE), is a minimally invasive procedure used to treat uterine fibroids and adenomyosis. Tiny particles are injected to block blood flow to the fibroids, causing them to shrink.",
    detail:
      "A non-surgical, uterus-preserving treatment that shrinks uterine fibroids and relieves heavy bleeding, pain, and pressure.",
    advantagesTitle: "Advantages",
    advantages: [
      "Minimally Invasive — no major surgery, faster recovery.",
      "Uterus Preservation — treats fibroids without removing the uterus.",
      "Effective Symptom Relief — reduces heavy bleeding, pain, and pressure.",
      "Short Recovery Time — most patients resume normal activities within 1–2 weeks.",
      "Lower Risk of Complications — less blood loss and fewer surgical risks.",
    ],
    closingNote:
      "UAE is a safe and effective alternative to surgery for women with symptomatic fibroids.",
  },
  {
    id: "prostatic-artery-embolization",
    name: "Prostatic Artery Embolization (PAE)",
    shortName: "Prostatic Artery Embolization (PAE)",
    category: "Men’s Health",
    summary:
      "PAE is a minimally invasive procedure used to treat an enlarged prostate (benign prostatic hyperplasia — BPH). It involves blocking the blood supply to the prostate, causing it to shrink and relieve urinary symptoms.",
    detail:
      "Suitable for men with moderate to severe BPH who want a non-surgical option with fewer complications and preserved function.",
    advantagesTitle: "Advantages",
    advantages: [
      "Non-surgical alternative to TURP (transurethral resection of the prostate).",
      "Faster recovery with minimal side effects.",
      "Preserves sexual function and reduces risk of urinary incontinence.",
    ],
    closingNote:
      "PAE is suitable for men with moderate to severe BPH who want a less invasive option with fewer complications.",
  },
];

