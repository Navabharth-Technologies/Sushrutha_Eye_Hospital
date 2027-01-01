export const diagnosticEquipmentGroups = [
  {
    id: 'cataract-diag',
    department: 'Cataract',
    eyebrow: 'Biometry & Slit-Lamp Imaging',
    image: '/images/equipments/real/zeiss-iol-master-700.jpg',
    summary:
      'High-precision ocular biometry and digital slit-lamp imaging to plan accurate cataract surgeries and personalised intraocular lens powers.',
    items: [
      {
        brand: 'ZEISS',
        name: 'Zeiss IOL Master 700 Biometry',
        role: 'Swept-source optical biometer for accurate axial length & IOL power calculation.',
        image: '/images/equipments/real/zeiss-iol-master-700.jpg',
      },
      {
        brand: 'CSO',
        name: 'CSO Slit Lamp with MIZAR Digital Imaging Camera Module',
        role: 'High-definition digital anterior segment evaluation & clinical photo documentation.',
        image: '/images/equipments/real/cso-slit-lamp-mizar.jpg',
      },
    ],
  },
  {
    id: 'refractive-diag',
    department: 'Refractive',
    eyebrow: 'Topography & Tear Film Analysis',
    image: '/images/equipments/real/sirius-plus.jpg',
    summary:
      'Detailed corneal mapping, thickness evaluation, and tear-film screening for safe and customised vision correction procedures.',
    items: [
      {
        brand: 'CSO',
        name: 'SIRIUS+ Corneal Pachymetry & Topography',
        role: 'Combined Scheimpflug & Placido corneal tomography for LASIK/PRK screening.',
        image: '/images/equipments/real/sirius-plus.jpg',
      },
      {
        brand: 'LIPIVIEW',
        name: 'Lipiview',
        role: 'Ocular surface interferometer measuring lipid layer thickness & meibomian function.',
        image: '/images/equipments/real/lipiview.jpg',
      },
    ],
  },
  {
    id: 'glaucoma-diag',
    department: 'Glaucoma',
    eyebrow: 'Visual Field & Pachymetry',
    image: '/images/equipments/real/zeiss-humphrey-hfa.jpg',
    summary:
      'Early glaucoma detection and long-term optic nerve monitoring using gold-standard visual field perimetry and corneal thickness measurement.',
    items: [
      {
        brand: 'ZEISS',
        name: 'Zeiss Humphrey Field Analyzer',
        role: 'Automated visual field perimetry for glaucoma detection and progression tracking.',
        image: '/images/equipments/real/zeiss-humphrey-hfa.jpg',
      },
      {
        brand: 'TOMEY / SP',
        name: 'SP 3000 Pachymeter',
        role: 'Precision ultrasonic corneal thickness measurement for accurate IOP interpretation.',
        image: '/images/equipments/real/sp-3000-pachymeter.jpg',
      },
    ],
  },
  {
    id: 'cornea-diag',
    department: 'Cornea',
    eyebrow: 'Tomography & Endothelial Analysis',
    image: '/images/equipments/real/oculus-pentacam.jpg',
    summary:
      'Advanced anterior segment tomography and cellular corneal analysis supporting early keratoconus care and transplant evaluation.',
    items: [
      {
        brand: 'OCULUS',
        name: 'OCULUS Pentacam',
        role: '3D rotating Scheimpflug imaging of the cornea and anterior chamber.',
        image: '/images/equipments/real/oculus-pentacam.jpg',
      },
      {
        brand: 'TOPCON',
        name: 'Topcon Specular Microscope',
        role: 'Non-contact corneal endothelial cell count and morphology assessment.',
        image: '/images/equipments/real/topcon-specular-microscope.jpg',
      },
    ],
  },
  {
    id: 'retina-diag',
    department: 'Retina',
    eyebrow: 'OCT, Fundus & Ultrasound',
    image: '/images/equipments/real/topcon-maestro-2-oct.webp',
    summary:
      'Comprehensive cross-sectional retinal scanning, colour fundus photography, and posterior segment ultrasound imaging.',
    items: [
      {
        brand: 'TOPCON',
        name: 'Topcon Maestro 2 OCT',
        role: 'Robotic optical coherence tomography for detailed macular & optic nerve imaging.',
        image: '/images/equipments/real/topcon-maestro-2-oct.webp',
      },
      {
        brand: 'TOPCON',
        name: 'Topcon TRC NW8F Fundus Camera',
        role: 'Non-mydriatic retinal colour photography and clinical screening.',
        image: '/images/equipments/real/topcon-trc-nw8f.webp',
      },
      {
        brand: 'APPASAMY',
        name: 'Appasamy AB Scan',
        role: 'Ophthalmic A/B-scan ultrasound for posterior segment and axial length assessment.',
        image: '/images/equipments/real/appasamy-ab-scan.png',
      },
    ],
  },
];

export const therapeuticEquipmentGroups = [
  {
    id: 'cataract-phaco',
    department: 'Cataract — Advanced Phaco Machines',
    shortLabel: 'Phaco Machines',
    eyebrow: 'Micro-Incision Phacoemulsification',
    image: '/images/equipments/real/alcon-centurion.jpg',
    summary:
      'Modern fluidic-controlled phacoemulsification systems engineered for stable, gentle, and efficient micro-incision cataract surgery.',
    items: [
      {
        brand: 'ALCON',
        name: 'Alcon Centurion® Vision System',
        role: 'Active Fluidics technology for enhanced anterior chamber stability.',
        image: '/images/equipments/real/alcon-centurion.jpg',
      },
      {
        brand: 'J&J VISION',
        name: 'Johnson & Johnson Veritas® Vision System',
        role: 'Dual-pump fluidics engineered for safety and ergonomic precision.',
        image: '/images/equipments/real/jj-veritas.jpg',
      },
      {
        brand: 'J&J VISION',
        name: 'Johnson & Johnson Whitestar Signature® Pro',
        role: 'Versatile ultrasound phaco platform with intelligent fluid management.',
        image: '/images/equipments/real/jj-whitestar-signature-pro.jpg',
      },
    ],
  },
  {
    id: 'cataract-microscopes',
    department: 'Cataract — High-Precision Operating Microscopes',
    shortLabel: 'Operating Microscopes',
    eyebrow: 'Surgical Visualisation & Guidance',
    image: '/images/equipments/real/alcon-revalia.jpg',
    summary:
      'High-definition optical visualisation suites with digital intraoperative guidance to support crisp, confident microsurgery.',
    items: [
      {
        brand: 'ALCON',
        name: 'Alcon Revalia',
        role: 'High-clarity ophthalmic surgical visualisation microscope.',
        image: '/images/equipments/real/alcon-revalia.jpg',
      },
      {
        brand: 'ZEISS',
        name: 'Zeiss OPMI Lumera® T',
        role: 'Stereo Coaxial Illumination for superior red reflex clarity.',
        image: '/images/equipments/real/zeiss-opmi-lumera-t.avif',
      },
      {
        brand: 'ZEISS',
        name: 'Zeiss OPMI Lumera® I',
        role: 'Precision cataract & anterior segment operating microscope.',
        image: '/images/equipments/real/zeiss-opmi-lumera-i.jpg',
      },
      {
        brand: 'ZEISS',
        name: 'Zeiss OPMI Visu 150',
        role: 'Reliable optical clarity for routine ophthalmic microsurgery.',
        image: '/images/equipments/real/zeiss-opmi-visu-150.avif',
        zoomScale: 1.9,
      },
      {
        brand: 'ZEISS',
        name: 'Zeiss Callisto eye®',
        role: 'Computer-assisted surgical alignment & toric IOL guidance system.',
        image: '/images/equipments/real/zeiss-callisto-eye.jpg',
      },
    ],
  },
  {
    id: 'refractive-ther',
    department: 'Refractive',
    shortLabel: 'Refractive',
    eyebrow: 'Laser Vision Correction',
    image: '/images/equipments/real/schwind-amaris-500e.png',
    summary:
      'Ultra-fast excimer laser platform built for precise, smooth, and personalised spectacle-free vision correction.',
    items: [
      {
        brand: 'SCHWIND',
        name: 'Schwind Amaris 500E Excimer Laser',
        role: 'High-speed eye-tracked laser for TransPRK and LASIK treatments.',
        image: '/images/equipments/real/schwind-amaris-500e.png',
      },
    ],
  },
  {
    id: 'retina-ther',
    department: 'Retina',
    shortLabel: 'Retina',
    eyebrow: 'Vitreoretinal Surgery & Retinal Laser',
    image: '/images/equipments/real/alcon-constellation.jpg',
    summary:
      'Integrated vitrectomy consoles and precision green laser platforms supporting complex retinal procedures and diabetic eye care.',
    items: [
      {
        brand: 'ALCON',
        name: 'Alcon Constellation® Vitrectomy Machine',
        role: 'High-speed vitreoretinal surgical platform with integrated laser & IOP control.',
        image: '/images/equipments/real/alcon-constellation.jpg',
      },
      {
        brand: 'RETIKARE',
        name: 'Retikare Vitrectomy Machine',
        role: 'Dedicated posterior segment vitrectomy surgical console.',
        image: '/images/equipments/real/retikare-vitrectomy.png',
      },
      {
        brand: 'ZEISS',
        name: 'Zeiss Visulas® 532s Green Laser',
        role: 'Precision retinal photocoagulation laser system.',
        image: '/images/equipments/real/zeiss-visulas-532s.png',
      },
    ],
  },
  {
    id: 'cornea-ther',
    department: 'Cornea',
    shortLabel: 'Cornea',
    eyebrow: 'Corneal Cross-Linking (C3R)',
    image: '/images/equipments/real/appasamy-cl-uvr.jpg',
    summary:
      'Dedicated corneal collagen cross-linking system to halt keratoconus progression and strengthen corneal tissue.',
    items: [
      {
        brand: 'APPASAMY',
        name: 'Appasamy CL-UVR System',
        role: 'Controlled UV-A irradiation device for corneal cross-linking (C3R).',
        image: '/images/equipments/real/appasamy-cl-uvr.jpg',
      },
    ],
  },
];
