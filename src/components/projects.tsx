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
    id: 'proj-ambarfish',
    name: 'AmbarFish',
    icon: 'https://ambarfish.com/images/footer-img.png',
    periodStart: '2025',
    periodEnd: '2026',
    isOngoing: false,
    description: [
      'Built a full-featured e-commerce platform for a UK-based seafood retailer',
      'Implemented product catalogue with category filters, custom cleaning & cutting order options',
      'Integrated checkout flow with delivery management',
      'Responsive, mobile-first design optimised for fast load times and ease of use',
    ],
    tags: ['React', 'Node.js','Next.js', 'Tailwind CSS'],
    href: 'https://ambarfish.com',
  },
  {
    id: 'proj-dhruvautomates',
    name: 'Dhruv Automates',
    icon: 'https://dhruvautomates.in/favicon/favicon.ico',
    periodStart: '2026',
    isOngoing: true,
    description: [
      'Designed and developed a landing page & portfolio for an AI & workflow automation consultant',
      'Showcased n8n workflows, AI chatbots, lead-gen systems and sales automation services',
      'Clean, conversion-focused layout with sections for services, case studies, and contact',
      'Optimised for SEO and performance with a professional, trust-building visual identity',
    ],
    tags: ['React', 'Tailwind CSS', 'Landing Page', 'Portfolio'],
    href: 'https://dhruvautomates.in',
  },
  {
    id: 'proj-minkfinancial',
    name: 'Mink Financial',
    icon: 'https://www.google.com/s2/favicons?domain=minkfinancial.io&sz=256',
    periodStart: '2025',
    isOngoing: true,
    description: [
      'Engineered the frontend architecture and interactive dashboard for a financial technology platform',
      'Developed complex data visualization interfaces to monitor financial metrics and transaction histories',
      'Focused on high performance, secure data handling, and responsive design using modern web technologies',
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Dashboard'],
    href: 'https://minkfinancial.io',
  },
  {
    id: 'proj-sonder',
    name: 'Sonder',
    icon: 'https://sonder-web-five.vercel.app/favicon.ico',
    periodStart: '2026',
    isOngoing: true,
    isDeveloping: true,
    description: [
      'Developed a modern, accessible component library for rapid UI development',
      'Built highly reusable and customizable UI components using React and Tailwind CSS',
      'Focused on developer experience with comprehensive documentation and TypeScript support',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Component Library'],
    href: 'https://sonder-web-five.vercel.app/',
  },
]

function ProjectItem({ project }: { project: Project }) {
  return (
    <div className="py-4 border-b border-line last:border-b-0">
      {/* Header Row */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background overflow-hidden">
          {project.icon ? (
            <img src={project.icon} alt={project.name} className="size-4 object-contain" />
          ) : (
            <span className="text-[10px] font-bold text-muted-foreground">
              {project.name[0]}
            </span>
          )}
        </div>

        {/* Name */}
        <div className="flex-1 flex items-center gap-2">
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="font-semibold font-geist leading-snug hover:underline cursor-pointer transition-all underline-offset-2">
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
