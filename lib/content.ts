export type Technology =
  | 'PHP'
  | 'JavaScript'
  | 'SQLite'
  | 'React Native'
  | 'Expo'
  | 'Firebase'
  | 'Java'
  | 'Lanterna'
  | 'Gradle'
  | 'Flutter'
  | 'Dart'
  | 'Kubernetes'
  | 'Ansible'
  | 'Next.js'
  | 'TypeScript'
  | 'Python'
  | 'FastAPI'
  | 'Docker'
  | 'Prometheus'
  | 'Grafana'

export type Screenshot = {
  src: string
  animatedSrc?: string
  variantWidths?: readonly number[]
  caption: string
  width: number
  height: number
}

export type ProjectClip = {
  src: string
  poster: string
  caption: string
  width: number
  height: number
  deferAutoplay?: boolean
}

export type Project = {
  slug: string
  name: string
  category: string
  preview: 'browser' | 'phone' | 'terminal'
  featured?: boolean
  summary: string
  description: readonly string[]
  stack: readonly Technology[]
  repository?: string
  demo?: string
  hoverClip?: string
  clips?: readonly ProjectClip[]
} & (
  | { cover: Screenshot; screenshots: readonly Screenshot[] }
  | { cover?: undefined; screenshots: readonly [Screenshot, ...Screenshot[]] }
)

export const projects: readonly Project[] = [
  {
    slug: 'alloy',
    name: 'Alloy',
    category: 'Web application',
    preview: 'browser',
    featured: true,
    summary:
      'A gym platform for booking classes, reserving equipment and managing schedules.',
    description: [
      'Alloy brings the day-to-day tasks of running and using a gym into one place. Members can find a class that fits their schedule, book a spot and reserve equipment. Trainers can see their upcoming classes and who’s signed up, while staff manage schedules and equipment availability.',
    ],
    stack: ['PHP', 'JavaScript', 'SQLite'],
    repository: 'https://github.com/dcl09/alloy',
    hoverClip: '/images/projects/alloy-preview.mp4',
    cover: {
      src: '/images/projects/alloy-cover.webp',
      variantWidths: [480, 800, 1200],
      caption: 'Alloy homepage',
      width: 1920,
      height: 960,
    },
    clips: [
      {
        src: '/images/projects/alloy-homepage.mp4',
        poster: '/images/projects/alloy-homepage-poster-1280.webp',
        caption: 'Alloy homepage walkthrough',
        width: 1920,
        height: 962,
      },
      {
        src: '/images/projects/alloy-memberpage.mp4',
        poster: '/images/projects/alloy-memberpage-poster-1280.webp',
        caption: 'Alloy member area walkthrough',
        width: 1920,
        height: 962,
      },
    ],
    screenshots: [],
  },
  {
    slug: 'cents',
    name: 'Cents',
    category: 'Mobile application',
    preview: 'phone',
    featured: true,
    summary:
      'A grocery shopping app that compares the cost of buying everything at one supermarket or splitting your list across several stores.',
    description: [
      'Cents helps you plan a grocery shop around a simple choice. You can find the cheapest supermarket for your whole list or see which combination of stores gives you the lowest total. Once you’ve decided where to shop, an interactive checklist lets you tick off items as you put them in your basket.',
      'The Firestore catalogue contains sample products and prices, along with a selection of real supermarket locations in the Porto metropolitan area.',
    ],
    stack: ['React Native', 'Expo', 'Firebase'],
    repository: 'https://github.com/dcl09/cents',
    hoverClip: '/images/projects/cents-preview.mp4',
    cover: {
      src: '/images/projects/cents-product.webp',
      caption: 'Product details with prices compared across supermarkets',
      width: 600,
      height: 1221,
    },
    screenshots: [
      {
        src: '/images/projects/cents-home.webp',
        caption: 'Home screen with grocery offers and products',
        width: 600,
        height: 1221,
      },
      {
        src: '/images/projects/cents-product.webp',
        caption: 'Product details with prices compared across supermarkets',
        width: 600,
        height: 1221,
      },
      {
        src: '/images/projects/cents-shopping-list.webp',
        caption: 'Interactive checklist with items checked off',
        width: 600,
        height: 1221,
      },
      {
        src: '/images/projects/cents-supermarkets.webp',
        caption: 'Nearby supermarkets filtered by distance and opening status',
        width: 600,
        height: 1221,
      },
    ],
    clips: [
      {
        src: '/images/projects/cents-demo-30fps.mp4',
        poster: '/images/projects/cents-home.webp',
        caption: 'Cents shopping workflow',
        width: 392,
        height: 800,
        deferAutoplay: true,
      },
    ],
  },
  {
    slug: 'ascent',
    name: 'Ascent',
    category: 'Game',
    preview: 'terminal',
    featured: true,
    summary:
      'A terminal dungeon crawler with five hand-built levels, tougher enemies and gear to collect along the way.',
    description: [
      'In Ascent, you climb through five levels of a dungeon, fighting enemies and opening chests for equipment and potions. Each floor gets harder, so the gear you pick up along the way matters.',
    ],
    stack: ['Java', 'Lanterna', 'Gradle'],
    repository: 'https://github.com/dcl09/ascent',
    hoverClip: '/images/projects/ascent-preview.mp4',
    screenshots: [
      {
        src: '/images/projects/ascent-gameplay.webp',
        variantWidths: [320, 560],
        animatedSrc: '/images/projects/ascent-gameplay-animated.webp',
        caption:
          'Dungeon gameplay with the player’s health and inventory on screen',
        width: 800,
        height: 742,
      },
    ],
  },
  {
    slug: 'personal-website',
    name: 'Personal Website',
    category: 'Portfolio',
    preview: 'browser',
    summary:
      'My engineering portfolio, with project case studies and a timeline of my experience and education.',
    description: [
      'I built this site to bring my academic projects, work experience and education together. Each project has a dedicated page with screenshots or a walkthrough, while the homepage gives a quick overview of my work.',
    ],
    stack: ['Next.js', 'TypeScript'],
    demo: '/',
    screenshots: [
      {
        src: '/images/projects/personal-website-home.webp',
        variantWidths: [480, 768],
        caption: 'Portfolio homepage in dark mode',
        width: 1440,
        height: 1160,
      },
      {
        src: '/images/projects/personal-website-experience.webp',
        variantWidths: [480, 768],
        caption: 'Experience and education timeline in light mode',
        width: 1440,
        height: 900,
      },
    ],
  },
]

type Experience = {
  dates: string
  title: string
  role?: string
  summary: string
  link?: { href: string; label: string }
  alignSummaryWithTitle?: boolean
}

export const robotair = {
  title: 'INESC TEC / Robotair',
  role: 'Chaos Engineering Intern',
  dates: 'Jun-Jul 2026, Sep 2026-present',
  summary:
    'I built tools to test the reliability and scalability of a robotics platform.',
  link: { href: '/experience/robotair', label: 'Read about the internship' },
  alignSummaryWithTitle: true,
} satisfies Experience

export const niaefeup = {
  dates: 'Oct 2025-present',
  title: 'NIAEFEUP',
  summary:
    'Student association for Informatics and Computing Engineering at FEUP.',
  link: { href: '/experience/niaefeup', label: 'Explore NIAEFEUP projects' },
} satisfies Experience

export const records: readonly Experience[] = [
  robotair,
  {
    dates: 'Nov 2026',
    title: 'SINF',
    role: 'Programme team',
    summary:
      'Helped plan the programme, contacted prospective speakers and supported them on site during talks and workshops.',
  },
  {
    ...niaefeup,
    summary:
      'Student association member working on uni and Niployments. Recruitment team, 2026.',
  },
  {
    dates: '2024-present',
    title: 'FEUP (University of Porto)',
    summary:
      'BSc in Informatics and Computing Engineering (expected July 2027)',
  },
]
