import React from 'react';
import {
  Activity,
  Award,
  Baby,
  Bandage,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Crosshair,
  Disc,
  Droplets,
  Eye,
  FileCheck2,
  FlaskConical,
  Focus,
  Gauge,
  Glasses,
  GraduationCap,
  HeartHandshake,
  LayoutGrid,
  Microscope,
  Orbit,
  PackageCheck,
  Pill,
  PlayCircle,
  Ruler,
  ScanEye,
  ScanLine,
  ScanSearch,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  SunMedium,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';

const baseProps = (size = 22) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
});

// Cataract Surgery: eye outline with clear intraocular lens (IOL) & haptics
export const CataractIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3.4" />
    <path d="M9.6 9.6 7.8 8.3" />
    <path d="M14.4 14.4 16.2 15.7" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

// Myopia Treatment: optical corrective eyeglasses
export const MyopiaIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <circle cx="6.5" cy="14" r="3.5" />
    <circle cx="17.5" cy="14" r="3.5" />
    <path d="M10 14a2 2 0 0 1 4 0" />
    <path d="M3 13 5.2 6.5A1.5 1.5 0 0 1 6.6 5.5H8" />
    <path d="M21 13l-2.2-6.5a1.5 1.5 0 0 0-1.4-1H16" />
  </svg>
);

// Refractive Surgeries (LASIK & PRK): precision laser focus beam on cornea/eye
export const RefractiveIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M3 14.5s3.5-5.5 9-5.5 9 5.5 9 5.5-3.5 5-9 5-9-5-9-5Z" />
    <circle cx="12" cy="14.5" r="2.3" />
    <path d="M12 2.5v3.5" />
    <path d="M8.5 3.8 10 6" />
    <path d="M15.5 3.8 14 6" />
  </svg>
);

// Glaucoma: eye pressure (IOP) gauge arc over eye
export const GlaucomaIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M4.2 11A8 8 0 0 1 19.8 11" />
    <path d="M12 6.5V3" />
    <path d="M12 11l3-3" />
    <path d="M3.5 15.5s3.5-4 8.5-4 8.5 4 8.5 4-3.5 4.2-8.5 4.2-8.5-4.2-8.5-4.2Z" />
    <circle cx="12" cy="15.5" r="1.8" />
  </svg>
);

// Cornea: side-profile curved corneal dome with light rays refracting inward
export const CorneaIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M11 4.5a7.5 7.5 0 0 1 0 15" />
    <path d="M11 6.8a5.2 5.2 0 0 1 0 10.4" />
    <path d="M2.5 8.5H9l4 3.5" />
    <path d="M2.5 15.5H9l4-3.5" />
    <circle cx="19" cy="12" r="1.8" />
  </svg>
);

// Retina: eye globe cross-section with branching retinal vessels at the back
export const RetinaIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 20.2c-.2-3.2 0-5.4 1.5-7.4" />
    <path d="M12 15.5c-1.8-.9-3.1-1.2-4.8-.8" />
    <path d="M12.7 13.8c1.5-1.1 2.9-1.5 4.6-1.2" />
    <path d="M12 11.4c-.7-1.6-1.6-2.8-3.1-3.6" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

// Uvea: concentric uveal/iris layer rings with clear pupil center
export const UveaIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" strokeDasharray="2.5 2.5" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 3.5v2" />
    <path d="M12 18.5v2" />
    <path d="M3.5 12h2" />
    <path d="M18.5 12h2" />
  </svg>
);

// Pediatric & Squint: balanced aligned pair of eyes focusing together
export const PediatricSquintIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M2.5 12c1.4-2.5 3.4-3.7 5-3.7s3.6 1.2 4.5 3.7c-1 2.5-3 3.7-4.5 3.7S3.9 14.5 2.5 12Z" />
    <path d="M12 12c1-2.5 3-3.7 4.5-3.7s3.6 1.2 5 3.7c-1.4 2.5-3.4 3.7-5 3.7S13 14.5 12 12Z" />
    <circle cx="7.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <path d="M12 6.2V4.5" />
    <path d="M9.5 6.8 8.7 5.3" />
    <path d="M14.5 6.8l.8-1.5" />
  </svg>
);

// Orbit, Oncology & Oculoplasty: contoured orbital frame & eyelid arch
export const OculoplastyIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <rect x="3" y="4.5" width="18" height="15" rx="6.5" />
    <path d="M6.5 12.2c1.8-2.6 3.7-3.7 5.5-3.7s3.7 1.1 5.5 3.7c-1.8 2.6-3.7 3.7-5.5 3.7s-3.7-1.1-5.5-3.7Z" />
    <circle cx="12" cy="12.2" r="1.7" />
  </svg>
);

// Contact Lens Clinic: curved soft contact lens dome with shimmer
export const ContactLensIcon = ({ size = 22 }) => (
  <svg {...baseProps(size)}>
    <path d="M4.5 14.5a7.5 7.5 0 0 1 15 0" />
    <path d="M4.5 14.5c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6" />
    <path d="M8.5 10.5a4.5 4.5 0 0 1 3-1.4" />
    <path d="M12 20v-1.2" />
  </svg>
);

export const eyeServiceIcons = {
  'cataract-surgery': <CataractIcon size={24} />,
  'myopia-treatment': <MyopiaIcon size={24} />,
  'refractive-surgeries': <RefractiveIcon size={24} />,
  glaucoma: <GlaucomaIcon size={24} />,
  cornea: <CorneaIcon size={24} />,
  retina: <RetinaIcon size={24} />,
  uvea: <UveaIcon size={24} />,
  'pediatric-squint': <PediatricSquintIcon size={24} />,
  'orbit-oncology-oculoplasty': <OculoplastyIcon size={24} />,
  'contact-lens-clinic': <ContactLensIcon size={24} />,
};

// Exact 1-to-1 unique icon mapping so no two hexagons on the same page ever share an icon
export const getFeatureIcon = (label = '', size = 22) => {
  const map = {
    // Cataract Surgery
    'Micro-Incision Phaco Surgery': <Sparkles size={size} />,
    'Customized IOL Options': <Disc size={size} />,
    'Precise Biometry Planning': <ScanLine size={size} />,
    'English & Kannada Post-Op Guides': <PlayCircle size={size} />,

    // Myopia Treatment
    'Child & Adult Myopia Care': <Baby size={size} />,
    'Prescription Progression Tracking': <TrendingUp size={size} />,
    'Specialized Optical Lenses': <Glasses size={size} />,
    'Visual Hygiene Counselling': <HeartHandshake size={size} />,

    // Refractive Surgeries
    'LASIK Laser Correction': <Crosshair size={size} />,
    'PRK Surface Ablation': <Zap size={size} />,
    'Corneal Eligibility Screening': <ScanEye size={size} />,
    'Rapid Visual Recovery': <Clock size={size} />,

    // Glaucoma
    'Early Pressure Screening': <Gauge size={size} />,
    'Optic Nerve Evaluation': <Eye size={size} />,
    'Visual Field Monitoring': <ScanLine size={size} />,
    'Medical & Surgical Care': <Stethoscope size={size} />,

    // Cornea
    'Slit-Lamp Corneal Care': <Microscope size={size} />,
    'Dry Eye Relief Clinic': <Droplets size={size} />,
    'Infection & Ulcer Management': <ShieldAlert size={size} />,
    'Corneal Injury Care': <Bandage size={size} />,

    // Retina
    'Diabetic Eye Care': <Activity size={size} />,
    'Dilated Retinal Exams': <Eye size={size} />,
    'Macular Evaluation': <Focus size={size} />,
    'Vitreoretinal Expertise': <Award size={size} />,

    // Uvea
    'Uveitis Diagnosis': <Search size={size} />,
    'Inflammation Control': <ShieldCheck size={size} />,
    'Coordinated Lab Workup': <FlaskConical size={size} />,
    'Flare-Up Prevention': <CalendarCheck size={size} />,

    // Pediatric & Squint
    'Child-Friendly Exams': <Baby size={size} />,
    'Squint (Strabismus) Care': <Focus size={size} />,
    'Amblyopia (Lazy Eye) Therapy': <SunMedium size={size} />,
    'Pediatric Eyewear Guidance': <Glasses size={size} />,

    // Orbit, Oncology & Oculoplasty
    'Eyelid & Ptosis Care': <Eye size={size} />,
    'Tear-Duct (Lacrimal) Care': <Droplets size={size} />,
    'Orbital Evaluations': <Orbit size={size} />,
    'Ocular Growth Screening': <ScanSearch size={size} />,

    // Contact Lens Clinic
    'Routine & Toric Lenses': <Disc size={size} />,
    'RGP & Specialty Guidance': <Sparkles size={size} />,
    'First-Time Wearer Training': <GraduationCap size={size} />,
    'Corneal Safety Checks': <ShieldCheck size={size} />,

    // Sushrutha Pharma
    'Genuine Ophthalmic Medicines': <Pill size={size} />,
    'Post-Operative Eye Care Kits': <PackageCheck size={size} />,
    'Trained Pharmacy Guidance': <HeartHandshake size={size} />,
    'Convenient Under-One-Roof Access': <Building2 size={size} />,

    // Sushrutha Opticals
    'Precision Prescription Lenses': <Glasses size={size} />,
    'Wide Range of Frames': <LayoutGrid size={size} />,
    'Blue-Light & UV Protection': <Sun size={size} />,
    'Expert Optical Fitting': <Ruler size={size} />,

    // Laboratory
    'Pre-Operative Blood Screening': <FlaskConical size={size} />,
    'Diabetic & Systemic Checks': <Activity size={size} />,
    'Accurate & Timely Reports': <FileCheck2 size={size} />,
    'Coordinated Doctor Review': <UserCheck size={size} />,
  };

  return map[label] || <CheckCircle2 size={size} />;
};
