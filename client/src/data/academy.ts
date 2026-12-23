import { Course, FaqItem, GalleryItem, WorkshopAgendaItem } from "@/types/academy";

export const ACADEMY_INFO = {
  name: "EDSPIR Academy",
  tagline: "Learn. Create. Inspire.",
  eyebrow: "CREATIVE MEDIA & FILMMAKING ACADEMY",
  market: "United Arab Emirates",
  workshopFeeAED: 100,
  workshopStartNote: "16th (month to be confirmed)",
  workshopFormat: "Live session (venue to be confirmed)",
  announcement:
    "Start Your Creative Journey — Introductory Workshop at AED 100.",
  pricingDisclaimer:
    "Proposed Christmas & New Year launch pricing. Offer dates, regular-price basis, tax treatment and written refund terms will be confirmed before enrolment opens.",
};

export const COURSES: Course[] = [
  {
    slug: "vfx-animation",
    title: "VFX, 2D & 3D Animation",
    shortTitle: "VFX & Animation",
    category: "Digital Production",
    level: "Foundation",
    duration: "4 Weeks",
    durationWeeks: 4,
    regularPriceAED: 3500,
    offerPriceAED: 1000,
    pricingNote: "Proposed launch offer (regular AED 3,500)",
    summary:
      "Explore visual effects, animation fundamentals, compositing and digital creative workflows.",
    overview:
      "A four-week foundation programme introducing learners to core VFX, 2D motion graphics, compositing and basic 3D production workflows through guided exercises and a final project.",
    tools: ["Adobe After Effects", "Cinema 4D", "DaVinci Resolve Fusion"],
    toolsNote: "Introductory workflows across listed tools.",
    finalOutcome:
      "A short composited VFX or motion graphics sequence incorporating a simple 3D element.",
    image: "/images/course-vfx.jpg",
    imageAlt:
      "Minimalist creative workstation displaying 3D wireframe geometry and lighting studies",
    accentLabel: "01 / VFX & 3D",
    curriculum: [
      {
        week: 1,
        title: "Orientation & Foundations",
        summary:
          "Interface orientation, project setup, media import, layers and keyframes.",
      },
      {
        week: 2,
        title: "2D Motion & Compositing",
        summary:
          "2D motion graphics, masking, tracking and introductory compositing.",
      },
      {
        week: 3,
        title: "Introductory 3D Workflow",
        summary:
          "Basic 3D objects, materials, lighting, camera movement and simple rendering.",
      },
      {
        week: 4,
        title: "Final Project & Review",
        summary: "Guided final project, review, export and feedback.",
      },
    ],
    objectives: [
      "Navigate core compositing and motion graphics interfaces with confidence.",
      "Apply masking, tracking and keyframe animation in practical exercises.",
      "Create and light simple 3D elements for integration into short sequences.",
      "Export a polished foundation portfolio piece after instructor feedback.",
    ],
    audience: [
      "Students exploring VFX and motion graphics.",
      "Social media creators adding visual effects to content.",
      "Beginners interested in 2D and 3D digital workflows.",
      "Freelancers expanding foundational post-production skills.",
    ],
    prerequisites:
      "No advanced software experience is required for the foundation level.",
    faqs: [
      {
        question: "Do I need prior 3D or VFX experience?",
        answer:
          "No. This is a beginner-friendly foundation programme starting with interface orientation and project setup.",
      },
      {
        question: "Are the batch dates confirmed?",
        answer:
          "Batch schedules and total contact hours will be confirmed by the academy before enrolment opens.",
      },
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    shortTitle: "Video Editing",
    category: "Digital Production",
    level: "Foundation",
    duration: "4 Weeks",
    durationWeeks: 4,
    regularPriceAED: 2000,
    offerPriceAED: 800,
    pricingNote: "Proposed launch offer (regular AED 2,000)",
    summary:
      "Learn editing fundamentals, visual storytelling, transitions, sound and post-production workflows.",
    overview:
      "A practical four-week programme covering media organisation, pacing, sound cleanup, titles, introductory colour grading and multi-platform export workflows.",
    tools: ["DaVinci Resolve", "Adobe Premiere Pro", "Final Cut Pro"],
    toolsNote:
      "Orientation across all three editors; guided exercises in a primary editor.",
    finalOutcome:
      "A finished short-form video with clean cuts, sound, titles and introductory colour grading.",
    image: "/images/course-editing.jpg",
    imageAlt:
      "Clean video editing desk with colour-calibrated monitor and audio controller",
    accentLabel: "02 / Post-Production",
    curriculum: [
      {
        week: 1,
        title: "Timeline & Cutting Basics",
        summary:
          "Media organisation, timeline, basic cutting and editing software overview.",
      },
      {
        week: 2,
        title: "Pacing, Titles & Sound",
        summary: "Transitions, titles, audio levels, sound cleanup and pacing.",
      },
      {
        week: 3,
        title: "Colour & Export",
        summary:
          "Colour correction, introductory grading and platform export settings.",
      },
      {
        week: 4,
        title: "Final Edit & Feedback",
        summary:
          "Edit a complete short video, receive feedback and export the final version.",
      },
    ],
    objectives: [
      "Organise raw footage and build clean, structured timelines.",
      "Shape pacing with purposeful cuts, transitions, titles and balanced audio.",
      "Perform basic colour correction and introductory grading.",
      "Deliver properly formatted exports for web and social platforms.",
    ],
    audience: [
      "Content creators and YouTubers.",
      "Aspiring video editors and post-production beginners.",
      "Students and career changers entering creative media.",
      "Freelancers looking to refine editing workflow fundamentals.",
    ],
    prerequisites:
      "No prior editing software experience is required. Mac access requirements for Final Cut Pro will be confirmed prior to sessions.",
    faqs: [
      {
        question: "Which editing software will be used in class?",
        answer:
          "You will receive orientation across DaVinci Resolve, Adobe Premiere Pro and Final Cut Pro, with guided exercises in a primary editor.",
      },
      {
        question: "Will I finish a complete video project?",
        answer:
          "Yes. Week 4 focuses on completing, reviewing and exporting a finished short-form video.",
      },
    ],
  },
  {
    slug: "cinematography",
    title: "Cinematography",
    shortTitle: "Cinematography",
    category: "Film Production",
    level: "Foundation",
    duration: "4 Weeks",
    durationWeeks: 4,
    regularPriceAED: 3500,
    offerPriceAED: 1000,
    pricingNote: "Proposed launch offer (regular AED 3,500)",
    summary:
      "Understand camera operation, lighting, framing, composition and cinematic storytelling.",
    overview:
      "A hands-on four-week foundation in camera craft, exposure, lenses, framing, camera movement and practical lighting setups leading to a short cinematic sequence.",
    tools: [
      "Camera Fundamentals",
      "Exposure & Lenses",
      "Lighting & Composition",
    ],
    toolsNote:
      "Camera access arrangements will be confirmed prior to practical sessions.",
    finalOutcome:
      "A short cinematic sequence demonstrating framing, exposure and lighting choices.",
    image: "/images/course-cinematography.jpg",
    imageAlt:
      "Cinema prime lens set and softbox lighting arranged in a bright minimalist studio",
    accentLabel: "03 / Camera & Light",
    curriculum: [
      {
        week: 1,
        title: "Camera & Exposure",
        summary:
          "Camera controls, exposure triangle, focus, lenses and safe equipment handling.",
      },
      {
        week: 2,
        title: "Framing & Movement",
        summary:
          "Composition, framing, shot sizes, camera movement and continuity.",
      },
      {
        week: 3,
        title: "Lighting & Visual Story",
        summary:
          "Basic lighting setups, practical camera exercises and visual storytelling.",
      },
      {
        week: 4,
        title: "Short Sequence Shoot",
        summary:
          "Plan and shoot a short sequence; review footage and receive feedback.",
      },
    ],
    objectives: [
      "Operate camera controls safely with a clear grasp of exposure and focus.",
      "Choose shot sizes, framing and camera movement to serve a visual story.",
      "Build foundational lighting setups for indoor and practical scenes.",
      "Shoot and review a short cinematic sequence with constructive feedback.",
    ],
    audience: [
      "Aspiring cinematographers and camera assistants.",
      "Filmmakers wanting stronger visual framing and lighting habits.",
      "Creators transitioning from phone video to dedicated camera craft.",
      "Beginners interested in hands-on studio production.",
    ],
    prerequisites:
      "No previous camera experience required. Equipment access details are confirmed before classes begin.",
    faqs: [
      {
        question: "Do I need to own a cinema camera?",
        answer:
          "Camera access and equipment requirements will be confirmed by the academy before practical sessions commence.",
      },
      {
        question: "Is the course mostly theory or practical?",
        answer:
          "The programme combines demonstrations, guided practical camera exercises and a final short-sequence shoot.",
      },
    ],
  },
  {
    slug: "film-direction",
    title: "Film Direction & Filmmaking",
    shortTitle: "Film Direction",
    category: "Film Production",
    level: "Foundation",
    duration: "4 Weeks",
    durationWeeks: 4,
    regularPriceAED: 1500,
    offerPriceAED: 750,
    pricingNote: "Proposed launch offer (regular AED 1,500)",
    summary:
      "Explore script development, visual storytelling, production planning and filmmaking fundamentals.",
    overview:
      "A four-week practical introduction to the director's workflow — from concept development and script breakdown to storyboarding, blocking, directing actors and filming a short scene.",
    tools: [
      "Script Development",
      "Storyboards & Shot Lists",
      "On-Set Directing Workflow",
    ],
    finalOutcome:
      "A small group short-film scene with script, shot list and completed footage.",
    image: "/images/course-direction.jpg",
    imageAlt:
      "Blank matte black clapperboard and storyboard sketches on a stone studio table",
    accentLabel: "04 / Direction",
    curriculum: [
      {
        week: 1,
        title: "Story & Script",
        summary:
          "Storytelling, concept development, script structure and scene breakdown.",
      },
      {
        week: 2,
        title: "Pre-Production Planning",
        summary:
          "Storyboarding, shot lists, casting considerations and pre-production planning.",
      },
      {
        week: 3,
        title: "Directing & On-Set Craft",
        summary:
          "Directing actors, working with crew, blocking and on-set communication.",
      },
      {
        week: 4,
        title: "Scene Production & Review",
        summary:
          "Film a short scene, review the edit and present the creative choices.",
      },
    ],
    objectives: [
      "Break down a script and develop a clear visual concept for a scene.",
      "Prepare storyboards, shot lists and pre-production plans.",
      "Practise blocking, crew communication and directing fundamentals.",
      "Collaborate on filming a short scene and present creative decisions.",
    ],
    audience: [
      "Aspiring film directors and independent storytellers.",
      "Writers wanting to understand on-set visual production.",
      "Content creators building narrative filmmaking skills.",
      "Beginners seeking a structured first filmmaking project.",
    ],
    prerequisites:
      "No previous directing or film school experience is required.",
    faqs: [
      {
        question: "Will I work in a group on the final scene?",
        answer:
          "Yes. The final outcome is a small group short-film scene complete with script, shot list and filmed footage.",
      },
      {
        question: "Does this programme guarantee placement or accreditation?",
        answer:
          "No. EDSPIR Academy offers practical, beginner-friendly foundation learning without guaranteeing employment, income or advanced qualifications.",
      },
    ],
  },
];

export const WORKSHOP_AGENDA: WorkshopAgendaItem[] = [
  {
    duration: "20 min",
    title: "Welcome & Academy Pathways",
    detail: "Academy introduction, foundation philosophy and learning pathways.",
  },
  {
    duration: "35 min",
    title: "Video Editing & VFX Demo",
    detail: "Live demonstrations of editing, motion graphics and compositing workflows.",
  },
  {
    duration: "35 min",
    title: "Camera, Framing & Lighting Demo",
    detail: "Hands-on walkthrough of camera controls, composition and basic lighting.",
  },
  {
    duration: "35 min",
    title: "Storytelling & Mini Exercise",
    detail: "Direction fundamentals followed by a guided mini practical exercise.",
  },
  {
    duration: "25 min",
    title: "Q&A & Programme Options",
    detail: "Open questions, course overview and enrolment options.",
  },
  {
    duration: "30 min",
    title: "Networking & Guidance",
    detail: "Break, individual guidance and optional follow-up booking.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Practical & hands-on learning",
    description:
      "Every session combines clear demonstrations with guided practice instead of passive slides.",
    icon: "Clapperboard",
  },
  {
    title: "Project-based creative education",
    description:
      "Each four-week programme builds toward a tangible sequence, edited video or filmed scene.",
    icon: "Layers",
  },
  {
    title: "Beginner-friendly foundations",
    description:
      "Designed for students, creators and beginners with no advanced software experience required.",
    icon: "Compass",
  },
  {
    title: "Creative portfolio development",
    description:
      "Leave with original foundation work created and reviewed during your programme.",
    icon: "FolderKanban",
  },
  {
    title: "Affordable introductory entry",
    description:
      "Explore our teaching style first through an accessible AED 100 live introductory workshop.",
    icon: "Sparkles",
  },
  {
    title: "Industry workflow exposure",
    description:
      "Learn structured pre-production, production and post-production habits used across media teams.",
    icon: "Workflow",
  },
] as const;

export const LEARNING_JOURNEY = [
  {
    step: "01",
    title: "Discover Your Interest",
    description: "Explore filmmaking, VFX, editing and cinematography paths.",
  },
  {
    step: "02",
    title: "Attend an Introductory Workshop",
    description: "Experience live demonstrations in our AED 100 3-hour session.",
  },
  {
    step: "03",
    title: "Choose Your Programme",
    description: "Select a four-week foundation track aligned with your goals.",
  },
  {
    step: "04",
    title: "Learn Through Practical Projects",
    description: "Follow weekly guided exercises and instructor feedback.",
  },
  {
    step: "05",
    title: "Build Your Creative Portfolio",
    description: "Complete and export your original foundation outcome.",
  },
  {
    step: "06",
    title: "Explore Advanced Learning",
    description: "Progress into specialised training and future masterclasses.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Studio Camera Rig Setup",
    category: "Filmmaking",
    image: "/images/hero-studio.jpg",
    alt: "Minimalist cinema camera rig inside a sunlit studio space",
    caption:
      "Visual direction preview — replace with approved EDSPIR Academy production photography.",
  },
  {
    id: "gal-2",
    title: "3D Geometry & Compositing Desk",
    category: "Animation",
    image: "/images/course-vfx.jpg",
    alt: "VFX workstation showing 3D wireframe shapes on a calibrated monitor",
    caption:
      "Visual direction preview — replace with approved EDSPIR Academy VFX lab photography.",
  },
  {
    id: "gal-3",
    title: "Colour & Timeline Suite",
    category: "Video Editing",
    image: "/images/course-editing.jpg",
    alt: "Editorial video editing desk with monitor and audio controller",
    caption:
      "Visual direction preview — replace with approved EDSPIR Academy editing suite media.",
  },
  {
    id: "gal-4",
    title: "Prime Lenses & Softbox Lighting",
    category: "Cinematography",
    image: "/images/course-cinematography.jpg",
    alt: "Prime lenses and lighting modifier in a studio soundstage",
    caption:
      "Visual direction preview — replace with approved EDSPIR Academy cinematography photography.",
  },
  {
    id: "gal-5",
    title: "Pre-Production & Storyboarding",
    category: "Behind the Scenes",
    image: "/images/course-direction.jpg",
    alt: "Matte black clapperboard and storyboard sheets on a neutral table",
    caption:
      "Visual direction preview — replace with approved EDSPIR Academy workshop media.",
  },
  {
    id: "gal-6",
    title: "Introductory Workshop Atmosphere",
    category: "Workshops",
    image: "/images/hero-studio.jpg",
    alt: "Bright creative studio preparing for a practical media session",
    caption:
      "Visual direction preview — official workshop photographs will be added after launch sessions.",
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: "Do I need previous experience?",
    answer:
      "No advanced software or filmmaking experience is required. All four launch programmes are designed as beginner-friendly foundation courses.",
  },
  {
    question: "What programmes are available?",
    answer:
      "EDSPIR Academy is launching with four foundation programmes: VFX, 2D & 3D Animation; Video Editing; Cinematography; and Film Direction & Filmmaking.",
  },
  {
    question: "How long are the foundation programmes?",
    answer:
      "Each foundation programme follows a proposed four-week structure with weekly guided exercises and a final project.",
    statusNote: "Exact batch schedules and total contact hours pending confirmation.",
  },
  {
    question: "How much does the introductory workshop cost?",
    answer:
      "The introductory live workshop registration fee is AED 100 per participant.",
  },
  {
    question: "How can I register?",
    answer:
      "You can submit your details on the Workshop Registration or Enrolment page. Online payment processing and automated confirmation emails will go live after backend integration.",
  },
  {
    question: "What equipment will I need?",
    answer:
      "Final equipment, computer and software access details (including camera access for Cinematography and Mac access for Final Cut Pro) will be confirmed before each batch begins.",
    statusNote: "Subject to academy approval.",
  },
  {
    question: "Where are the classes conducted?",
    answer:
      "Classes and live workshops are planned in the United Arab Emirates. The confirmed venue address and schedule will be published prior to enrolment.",
    statusNote: "Venue pending final confirmation.",
  },
];
