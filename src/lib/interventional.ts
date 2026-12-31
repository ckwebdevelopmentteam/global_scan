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

export type InterventionalServiceProcedure = {
  id: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  bookingScan?: string;
};

export type InterventionalServiceArea = {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  highlights: { label: string; value: string }[];
  procedures: InterventionalServiceProcedure[];
};

export const interventionalServiceAreas: InterventionalServiceArea[] = [
  {
    id: "vascular",
    title: "Vascular",
    shortTitle: "Vascular",
    tagline: "Restoring limb & cerebral blood flow and treating venous disease",
    summary:
      "Minimally invasive catheter-based treatments for peripheral arterial disease (PAD), varicose veins, neurovascular conditions, and dialysis access—restoring circulation and preventing serious complications without open vascular surgery.",
    highlights: [
      { label: "Image Guidance", value: "Fluoroscopy, DSA Angiography & Ultrasound" },
      { label: "Access", value: "Tiny pinhole arterial or venous catheter entry" },
      { label: "Patient Benefit", value: "Restores limb & brain flow without open surgery" },
    ],
    procedures: [
      {
        id: "evla-glue-treatment",
        name: "Endovenous Laser Ablation (EVLA) & Glue Treatment",
        summary:
          "Modern non-surgical treatments using laser energy (EVLA/EVLT) or medical-grade venous glue to close refluxing varicose veins, relieving leg pain and swelling with minimal discomfort.",
        image: "/images/ir-kerala-evla.jpg",
        imageAlt: "Specialist performing lower-leg Doppler ultrasound assessment for EVLA varicose vein closure",
        bookingScan: "Endovenous Laser Ablation (EVLA) & Glue Treatment",
      },
      {
        id: "pad-balloon-angioplasty-stenting",
        name: "Balloon Angioplasty & Stenting (PAD)",
        summary:
          "Inflation of a specialized balloon catheter to reopen narrowed limb arteries—with stent deployment when needed—relieving walking pain (claudication) and healing peripheral ulcers.",
        image: "/images/ir-suite-vascular.jpg",
        imageAlt: "Vascular interventional angiography suite for peripheral balloon angioplasty and stenting",
      },
      {
        id: "pad-angiography-atherectomy-thrombectomy",
        name: "Angiography, Atherectomy & Thrombectomy",
        summary:
          "Contrast vessel mapping to locate arterial blockages, catheter-based removal of plaque buildup (atherectomy), and targeted thrombolysis or thrombectomy to clear acute blood clots.",
        image: "/images/ir-vascular.jpg",
        imageAlt: "Interventional specialist performing image-guided vascular catheter assessment",
      },
      {
        id: "neurovascular-stenting-coiling",
        name: "Neurovascular Care (Carotid Stenting & Coiling)",
        summary:
          "Endovascular Cerebral Angiography, Carotid Artery Stenting to prevent stroke from carotid narrowing, and Intracranial Aneurysm Coiling to treat brain aneurysms without open brain surgery.",
        image: "/images/mri-brain-scans.png",
        imageAlt: "Neurovascular brain imaging supporting stroke prevention and aneurysm treatment",
      },
      {
        id: "dialysis-av-fistuloplasty-ivc-filter",
        name: "Dialysis AV Fistuloplasty & IVC Filter Placement",
        summary:
          "Endovascular salvage and maintenance of haemodialysis AV fistulas and grafts via balloon angioplasty and thrombectomy, alongside targeted IVC filter placement for clot protection.",
        image: "/images/ir-hepatobiliary.jpg",
        imageAlt: "Fluoroscopy C-arm angiography suite for dialysis access and vascular interventions",
      },
    ],
  },
  {
    id: "womens-health",
    title: "Women’s Health",
    shortTitle: "Women’s Health",
    tagline: "Uterus-preserving, minimally invasive alternatives to surgery",
    summary:
      "Interventional radiology plays a significant role in women’s health, offering image-guided outpatient procedures for fibroids, pelvic congestion, blocked fallopian tubes, and breast lesions with less risk, less pain, and faster recovery.",
    highlights: [
      { label: "Uterus Sparing", value: "Treats fibroids without hysterectomy or large cuts" },
      { label: "Anaesthesia", value: "Local anaesthesia & sedation (same-day care)" },
      { label: "Recovery", value: "Less pain with 1–2 week return to daily life" },
    ],
    procedures: [
      {
        id: "uterine-fibroid-embolization",
        name: "Uterine Fibroid Embolization (UFE)",
        summary:
          "A non-surgical, uterus-preserving treatment for uterine fibroids and adenomyosis that shrinks fibroids by blocking excess blood flow—relieving heavy bleeding, pelvic pain, and pressure.",
        image: "/images/ir-kerala-ufe.jpg",
        imageAlt: "Specialist reviewing pelvic imaging with a female patient for Uterine Fibroid Embolization",
        bookingScan: "Uterine Fibroid Embolization (UFE)",
      },
      {
        id: "ovarian-vein-embolization",
        name: "Ovarian Vein Embolization",
        summary:
          "A targeted catheter-based treatment for pelvic congestion syndrome—a common cause of chronic pelvic pain caused by enlarged pelvic veins—without open surgical incisions.",
        image: "/images/ir-suite-womens.jpg",
        imageAlt: "Women's health ultrasound and interventional suite for pelvic vein embolisation",
      },
      {
        id: "fallopian-tube-recanalization",
        name: "Fallopian Tube Recanalization",
        summary:
          "A minimally invasive, fluoroscopy-guided micro-catheter procedure performed on an outpatient basis to reopen proximal fallopian tube blockages and help improve fertility.",
        image: "/images/ir-womens-health.jpg",
        imageAlt: "Clinical women's health consultation and interventional care",
      },
      {
        id: "vacuum-assisted-breast-biopsy",
        name: "Vacuum-Assisted Breast Biopsy (VABB)",
        summary:
          "An outpatient, scar-minimizing alternative to open surgery for diagnosing breast abnormalities and completely removing small benign lesions such as fibroadenomas under imaging guidance.",
        image: "/images/clinic.webp",
        imageAlt: "Interventional radiology team performing Vacuum-Assisted Breast Biopsy (VABB)",
        bookingScan: "Vacuum-Assisted Breast Biopsy (VABB)",
      },
    ],
  },
  {
    id: "non-vascular",
    title: "Non-Vascular",
    shortTitle: "Non-Vascular",
    tagline: "Diagnostic sampling, nephrology, urology & musculoskeletal care",
    summary:
      "Outpatient ultrasound- and CT-guided diagnostic sampling alongside targeted non-vascular interventions in nephrology, urology, musculoskeletal pain management, and fluid drainage—all without open surgery.",
    highlights: [
      { label: "Targeting", value: "Real-time Ultrasound (USG), CT & Fluoroscopy" },
      { label: "Clinical Scope", value: "Biopsies, Nephrostomy, Renal & MSK Care" },
      { label: "Patient Benefit", value: "Local anaesthesia care with minimal downtime" },
    ],
    procedures: [
      {
        id: "guided-fnac-biopsy",
        name: "Guided FNAC / Biopsy",
        summary:
          "Performed under real-time ultrasound or CT guidance, image-guided FNAC and core biopsy provide accurate tissue sampling for diagnosing tumours, infections, and lesions without major surgery.",
        image: "/images/ir-kerala-fnac.jpg",
        imageAlt: "Radiologist performing ultrasound-guided FNAC sampling for a seated senior patient",
        bookingScan: "Guided FNAC / Biopsy",
      },
      {
        id: "percutaneous-nephrostomy-ureteral-stenting",
        name: "Percutaneous Nephrostomy & Ureteral Stenting",
        summary:
          "Image-guided kidney drainage tube placement and internal ureteral stenting to bypass urinary tract blockages from stones or strictures and protect kidney function.",
        image: "/images/ir-non-vascular.jpg",
        imageAlt: "Ultrasound-guided nephrology and urology interventional workstation",
      },
      {
        id: "renal-biopsy-tumour-embolization",
        name: "Renal Biopsy & Renal Artery / AVM Care",
        summary:
          "Ultrasound- or CT-guided kidney biopsy alongside catheter angioplasty/stenting for renal artery stenosis and selective embolisation of renal tumours or AVMs.",
        image: "/images/ir-guided-biopsy-procedure.jpg",
        imageAlt: "Image-guided renal tissue sampling and nephrology intervention",
      },
      {
        id: "musculoskeletal-gae-vertebroplasty",
        name: "Musculoskeletal Care & GAE (Joints & Spine)",
        summary:
          "Includes image-guided joint injections, bone biopsies, vertebroplasty/kyphoplasty for spine fractures, and Genicular Artery Embolisation (GAE) for knee osteoarthritis, frozen shoulder, and plantar fasciitis.",
        image: "/images/ir-guided-biopsy.jpg",
        imageAlt: "Musculoskeletal and spine interventional radiology guidance suite",
      },
      {
        id: "percutaneous-sclerotherapy-abscess-drainage",
        name: "Percutaneous Sclerotherapy & Fluid Drainage",
        summary:
          "Targeted sclerotherapy for low-flow venous malformations and safe image-guided drainage of infected or inflammatory abscesses and fluid collections.",
        image: "/images/facility-ultrasound-equipment.png",
        imageAlt: "High-resolution diagnostic ultrasound equipment for guided drainage and sclerotherapy",
      },
    ],
  },
  {
    id: "thermal-ablations",
    title: "Thermal Ablations",
    shortTitle: "Thermal Ablations",
    tagline: "Shrinking nodules and tumours cleanly without surgical scars",
    summary:
      "Energy-based Microwave Ablation (MWA), Radiofrequency Ablation (RFA), and vacuum-assisted techniques precisely treat benign thyroid nodules, liver tumours, painful bone lesions, and benign breast lumps while preserving healthy organ function.",
    highlights: [
      { label: "Energy Modality", value: "Microwave (MWA), RFA & Vacuum-Assisted (VABB)" },
      { label: "Organ Sparing", value: "Shrinks nodules & lesions without surgical scars" },
      { label: "Recovery", value: "Outpatient procedure preserving gland function" },
    ],
    procedures: [
      {
        id: "thyroid-nodule-ablation",
        name: "Thyroid Nodule Ablation",
        summary:
          "Energy-based MWA or RFA targets benign thyroid nodules precisely without neck incisions, shrinking the nodule and relieving pressure while preserving normal thyroid function.",
        image: "/images/ir-kerala-thyroid.jpg",
        imageAlt: "Interventional specialist performing ultrasound-guided thyroid nodule ablation",
        bookingScan: "Thyroid Nodule Ablation",
      },
      {
        id: "liver-tumour-ablation",
        name: "Thermal (MWA / RFA) Liver Tumour Ablation",
        summary:
          "Ultrasound- or CT-guided Microwave or Radiofrequency Ablation delivers targeted heat to destroy focal liver tumours while sparing surrounding healthy hepatic tissue.",
        image: "/images/ir-suite-ablation.jpg",
        imageAlt: "Thermal ablation clinical suite for MWA and RFA tumour treatment",
      },
      {
        id: "breast-fibroadenoma-vabb-ablation",
        name: "Breast Fibroadenoma Ablation / VABB",
        summary:
          "Outpatient ultrasound-guided vacuum-assisted excision and non-surgical ablation to completely remove benign breast lumps with no stitches and minimal scarring.",
        image: "/images/ir-thermal-ablations.jpg",
        imageAlt: "Targeted non-surgical breast lesion and thermal ablation procedure",
        bookingScan: "Vacuum-Assisted Breast Biopsy (VABB)",
      },
      {
        id: "msk-bone-rfa",
        name: "Musculoskeletal Bone Lesion RFA",
        summary:
          "CT-guided Radiofrequency Ablation used to treat painful bone conditions such as osteoid osteoma or focal bone lesions by accurately destroying abnormal tissue without open surgery.",
        image: "/images/clinic.webp",
        imageAlt: "Interventional radiology team preparing CT-guided thermal ablation",
      },
    ],
  },
  {
    id: "mens-health",
    title: "Men’s Health",
    shortTitle: "Men’s Health",
    tagline: "Preserving function with safer, non-surgical outpatient options",
    summary:
      "Men’s health procedures for the prostate, vascular system, and reproductive health—performed safely without general anaesthesia to reduce complications, preserve function, and speed up recovery.",
    highlights: [
      { label: "Anaesthesia", value: "No general anaesthesia required for PAE & varicocele" },
      { label: "Function", value: "Preserves sexual function and lowers TURP risks" },
      { label: "Recovery", value: "Quick outpatient recovery with minimal downtime" },
    ],
    procedures: [
      {
        id: "prostatic-artery-embolization",
        name: "Prostatic Artery Embolization (PAE)",
        summary:
          "A minimally invasive non-surgical alternative to TURP for men with benign prostatic hyperplasia (enlarged prostate), relieving urinary symptoms while preserving function.",
        image: "/images/ir-kerala-pae.jpg",
        imageAlt: "Specialist discussing pelvic vascular angiogram with a smiling senior patient",
        bookingScan: "Prostatic Artery Embolization (PAE)",
      },
      {
        id: "varicocele-embolization",
        name: "Varicocele Embolization",
        summary:
          "A non-surgical catheter approach to treating varicocele—a leading cause of male infertility and scrotal ache—with no scrotal incision and same-day recovery.",
        image: "/images/ir-mens-health.jpg",
        imageAlt: "Men's health interventional workstation for varicocele embolisation",
      },
      {
        id: "testicular-vein-embolization",
        name: "Testicular Vein Embolization",
        summary:
          "Targeted pinhole embolisation treating swollen or painful scrotal veins under local anaesthesia without stitches or hospital admission.",
        image: "/images/ir-suite-mens.jpg",
        imageAlt: "Men's health interventional diagnostic suite",
      },
      {
        id: "trus-guided-prostate-biopsy",
        name: "TRUS-Guided Prostate Biopsy",
        summary:
          "Transrectal ultrasound-guided sampling in which multiple targeted tissue samples are taken from the prostate under real-time guidance to diagnose prostate conditions accurately.",
        image: "/images/facility-ultrasound-machine.png",
        imageAlt: "Ultrasound imaging console supporting TRUS-guided prostate evaluation",
      },
    ],
  },
  {
    id: "hepatobiliary",
    title: "GI & Hepatobiliary",
    shortTitle: "Hepatobiliary",
    tagline: "Targeted liver, biliary, pancreatic & GI tract interventions",
    summary:
      "Interventional Radiology in hepatobiliary and gastrointestinal (GI) care uses real-time ultrasound, fluoroscopy, and CT guidance to manage liver tumours, bile duct blockages, portal hypertension, and GI bleeding without open surgery.",
    highlights: [
      { label: "Image Guidance", value: "Real-time Fluoroscopy, Ultrasound & CT" },
      { label: "Key Care", value: "TACE / SIRT, PTBD, TIPS, PVE & Liver Biopsy" },
      { label: "Patient Benefit", value: "Minimally invasive care reducing hospital stays" },
    ],
    procedures: [
      {
        id: "tace-sirt-liver",
        name: "Chemoembolization & Radioembolization (TACE / SIRT)",
        summary:
          "Selective catheter delivery of chemotherapy beads (TACE) or radioactive microspheres (SIRT) directly to liver tumours, maximizing local effect while reducing systemic side effects.",
        image: "/images/ir-hepatobiliary.jpg",
        imageAlt: "Hepatobiliary fluoroscopy and angiography suite for TACE and SIRT",
      },
      {
        id: "ptbd-biliary-drainage",
        name: "Percutaneous Biliary Drainage / Stenting (PTBD)",
        summary:
          "Image-guided catheter drainage or internal biliary stenting to relieve obstructive jaundice and blocked bile ducts without open abdominal surgery.",
        image: "/images/ir-suite-ablation.jpg",
        imageAlt: "Clinical interventional suite for percutaneous biliary drainage and stenting",
      },
      {
        id: "tips-shunt",
        name: "Transjugular Intrahepatic Portosystemic Shunt (TIPS)",
        summary:
          "Creation of an internal channel inside the liver under fluoroscopy to reduce high portal pressure (portal hypertension), controlling variceal bleeding and ascites.",
        image: "/images/ir-suite-vascular.jpg",
        imageAlt: "Angiography suite for Transjugular Intrahepatic Portosystemic Shunt (TIPS)",
      },
      {
        id: "tjlb-liver-biopsy",
        name: "Percutaneous & Transjugular Liver Biopsy (TJLB)",
        summary:
          "Safe image-guided or jugular-vein liver tissue sampling (TJLB), providing accurate diagnosis even for patients with bleeding risk or ascites.",
        image: "/images/ir-guided-biopsy.jpg",
        imageAlt: "Ultrasound-guided liver biopsy sampling workstation",
      },
      {
        id: "portal-vein-gi-bleeding-embolization",
        name: "Portal Vein & GI Bleeding Embolization",
        summary:
          "Pre-operative Portal Vein Embolization (PVE) to help healthy liver remnant grow before resection, plus emergency catheter embolisation to stop active GI bleeding.",
        image: "/images/ir-vascular.jpg",
        imageAlt: "Catheter embolisation control for portal vein and GI bleeding management",
      },
      {
        id: "gi-abscess-drainage-peg",
        name: "Abscess Drainage & Percutaneous Gastrostomy (PEG)",
        summary:
          "Targeted percutaneous drainage of liver or abdominal abscesses/collections and fluoroscopy-guided PEG/G-tube placement for safe nutritional access.",
        image: "/images/ir-non-vascular.jpg",
        imageAlt: "Ultrasound and CT guidance console for abscess drainage and PEG placement",
      },
    ],
  },
];
