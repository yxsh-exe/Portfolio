import { ArrowSquareOut } from 'phosphor-react'
import { Tag } from '@/components/ui/tag'
import { Panel, PanelContent, PanelHeader, PanelTitle } from './ui/panel'

interface Project {
  id: string
  name: string
  icon?: string
  periodStart: string
  periodEnd?: string
  isOngoing?: boolean
  isDeveloping?: boolean
  description: string[]
  tags?: string[]
  href?: string
}

const PROJECTS: Project[] = [
  {
    id: 'proj-sonder',
    name: 'Sonder',
    periodStart: '2026',
    isOngoing: true,
    isDeveloping: true,
    description: [
      'Developing a modern, accessible component library for rapid UI development',
      'Building highly reusable and customizable UI components using React and Tailwind CSS',
      'Focused on developer experience with comprehensive documentation and TypeScript support',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Component Library'],
    href: 'https://sonder-web-five.vercel.app/',
  },
  {
    id: 'proj-ambarfish',
    name: 'AmbarFish',
    icon: 'https://ambarfish.com/images/footer-img.png',
    periodStart: '2025',
    periodEnd: '2026',
    isOngoing: false,
    description: [
      'Built a full-featured e-commerce platform for a UK-based seafood retailer',
      'Currently serving 40 to 50 daily active users with high reliability',
      'Responsive, mobile-first design optimised for fast load times and ease of use',
    ],
    tags: ['React', 'Node.js','Next.js', 'Tailwind CSS'],
    href: 'https://ambarfish.com',
  },
  {
    id: 'proj-dbase',
    name: 'DBase',
    periodStart: '2025',
    isOngoing: false,
    description: [
      'Built a schema visualiser app with automated SQL generation and a canvas interface',
      'Designed an interactive schema builder for defining tables, relationships, and generating queries',
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Canvas'],
    href: 'https://dbase-six.vercel.app/',
  },
  {
    id: 'proj-dhruvautomates',
    name: 'Dhruv Automates',
    periodStart: '2026',
    isOngoing: false,
    description: [
      'Designed and developed a landing page & portfolio for an AI & workflow automation consultant',
      'Clean, conversion-focused layout with sections for services, case studies, and contact',
      'Optimised for SEO and performance with a professional, trust-building visual identity',
    ],
    tags: ['React', 'Tailwind CSS', 'Landing Page', 'Portfolio'],
    href: 'https://dhruvautomates.in',
  },
  {
    id: 'proj-minkfinancial',
    name: 'Mink Financial',
    periodStart: '2026',
    isOngoing: false,
    description: [
      'Engineered the frontend architecture and interactive dashboard for a financial technology platform',
      'Developed complex data visualization interfaces to monitor financial metrics and transaction histories',
      'Focused on high performance, secure data handling, and responsive design using modern web technologies',
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Dashboard'],
    href: 'https://minkfinancial.io',
  },
]

function ProjectItem({ project }: { project: Project }) {
  const getFaviconUrl = (url?: string) => {
    if (!url) return null;
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return null;
    }
  };

  const iconUrl = project.icon || getFaviconUrl(project.href);

  return (
    <div className="py-4 border-b border-line last:border-b-0">
      {/* Header Row */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background overflow-hidden">
          {iconUrl ? (
            <img src={iconUrl} alt={project.name} className="size-4 object-contain rounded-[2px]" />
          ) : (
            <span className="text-[10px] font-bold text-muted-foreground">
              {project.name[0]}
            </span>
          )}
        </div>

        {/* Name */}
        <div className="flex-1 flex items-center gap-2">
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="relative font-semibold font-geist leading-snug cursor-pointer transition-colors before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-current before:content-[''] before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] hover:before:origin-left hover:before:scale-x-100">
            {project.name}
          </a>
          {project.isDeveloping && (
            <span className="px-2 py-0.5 text-[10px] font-semibold text-white bg-blue-500 rounded-full font-geist">
              Developing
            </span>
          )}
        </div>

        {/* Live site link */}
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`Visit ${project.name}`}
          >
            <ArrowSquareOut className="size-4" />
          </a>
        )}
      </div>

      {/* Period */}
      <div className="pl-9 mt-1 text-sm text-muted-foreground font-geist">
        {project.periodStart}
        {project.isOngoing ? (
          <>
            <span className="font-mono mx-0.5">—</span>
            <span>∞</span>
          </>
        ) : project.periodEnd ? (
          <>
            <span className="font-mono mx-0.5">—</span>
            <span>{project.periodEnd}</span>
          </>
        ) : null}
      </div>

      {/* Description bullet points */}
      <ul className="pl-9 mt-2 space-y-1">
        {project.description.map((point, i) => (
          <li key={i} className="text-sm text-muted-foreground font-geist leading-relaxed flex gap-2">
            <span className="mt-[6px] size-1 shrink-0 rounded-full bg-muted-foreground/50" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 pt-3 pl-9">
          {project.tags.map((tag, i) => (
            <li key={i} className="flex">
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Projects() {
  return (
    <Panel id="projects">
      <PanelHeader>
        <PanelTitle>Projects</PanelTitle>
      </PanelHeader>
      <PanelContent className="space-y-0 p-0">
        <div className="px-4 md:px-6">
          {PROJECTS.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </PanelContent>
    </Panel>
  )
}
