import { Code, Infinity, GraduationCap } from 'phosphor-react'
import { Markdown } from '@/components/markdown'
import { ProseNormal } from '@/components/ui/typography'
import { Tag } from '@/components/ui/tag'
import { Panel, PanelContent, PanelHeader, PanelTitle } from './ui/panel'
import { cn } from '@/lib/utils'

interface ExperienceItem {
  id: string
  title: string
  subtitle?: string
  employmentPeriod?: {
    start: string
    end?: string
  }
  employmentType?: string
  description?: string
  icon?: React.ReactElement
  skills?: string[]
}

interface ExperienceSection {
  id: string
  name: string
  website?: string
  isCurrentEmployer?: boolean
  items: ExperienceItem[]
}

interface EducationItem {
  id: string
  school: string
  degree?: string
  field?: string
  periodStart?: string
  periodEnd?: string
  description?: string
}

const EXPERIENCES: ExperienceSection[] = [
  {
    id: 'parkar',
    name: 'Parkar',
    website: 'https://parkar.in',
    isCurrentEmployer: true,
    items: [
      {
        id: 'pos-1',
        title: 'Intern',
        employmentType: 'Internship',
        employmentPeriod: {
          start: '03.2026',
        },
        description: `- Configured Grafana and Zabbix dashboards to monitor system health and performance metrics in a live production environment.
- Deepened Linux administration skills including shell scripting, process management, and system diagnostics.
- Studied TCP/IP, DNS, VPCs; completed AWS Cloud Practitioner fundamentals covering EC2, S3, IAM, CloudWatch, and RDS.`,
        skills: ['Linux', 'AWS', 'Grafana', 'Zabbix', 'Networking', 'Shell Scripting'],
      },
    ],
  },
  {
    id: 'freelance',
    name: 'Freelance',
    items: [
      {
        id: 'pos-2',
        title: 'Full-stack Developer',
        employmentType: 'Freelance',
        employmentPeriod: {
          start: '04.2023',
        },
        description: `- Building custom web applications for clients
- End-to-end project ownership and delivery
- Client communication and project management`,
        skills: ['React', 'Next.js', 'Node.js', 'MongoDB'],
      },
    ],
  },
]

const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    school: 'SAL Engineering Technical Institute',
    degree: 'Bachelor of Engineering',
    field: 'Computer Engineering',
    periodStart: '2022',
    periodEnd: '2026',
    description: `- Completed Bachelor of Engineering in Computer Engineering
- Focused on web development, software engineering, and modern tech stacks`,
  },
]

interface ItemProps {
  item: ExperienceItem | EducationItem
  icon?: React.ReactElement
}

function Item({ item, icon }: ItemProps) {
  const isExperience = 'employmentPeriod' in item
  const isEducation = 'school' in item

  const title = isExperience ? item.title : isEducation ? item.school : ''
  const subtitle = isEducation ? item.degree : undefined
  const metaType = isExperience ? item.employmentType : undefined
  const metaPeriod = isExperience
    ? item.employmentPeriod
    : isEducation
      ? { start: item.periodStart || '', end: item.periodEnd }
      : undefined
  const description = item.description
  const skills = isExperience && 'skills' in item ? item.skills : undefined

  const isOngoing = isExperience && item.employmentPeriod && !item.employmentPeriod.end

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex size-6 shrink-0 items-center justify-center rounded-lg',
            'bg-muted text-muted-foreground',
            'border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background',
            '[&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'
          )}
        >
          {icon}
        </div>

        <div className="flex-1">
          <h4 className="font-medium text-balance font-geist">{title}</h4>
          {subtitle && <p className="text-sm text-muted-foreground font-geist">{subtitle}</p>}
        </div>
      </div>

      {metaType || metaPeriod ? (
        <div className="flex items-center gap-2 pl-9 text-sm text-muted-foreground font-geist">
          {metaType && (
            <>
              <dl>
                <dt className="sr-only">Type</dt>
                <dd>{metaType}</dd>
              </dl>
              <div className="h-4 w-px bg-border" />
            </>
          )}

          {metaPeriod && (
            <dl>
              <dt className="sr-only">Period</dt>
              <dd className="flex items-center gap-0.5">
                {isOngoing ? (
                  <>
                    <span>{metaPeriod.start}</span>
                    <span className="font-mono">—</span>
                    <Infinity className="size-4 translate-y-[0.5px]" weight="bold" />
                    <span className="sr-only">Present</span>
                  </>
                ) : metaPeriod.end ? (
                  <>
                    <span>{metaPeriod.start}</span>
                    <span className="font-mono">—</span>
                    <span>{metaPeriod.end}</span>
                  </>
                ) : (
                  <span>{metaPeriod.start}</span>
                )}
              </dd>
            </dl>
          )}
        </div>
      ) : null}

      {description && (
        <ProseNormal className="pt-2 pl-9 font-geist">
          <Markdown>{description}</Markdown>
        </ProseNormal>
      )}

      {skills && skills.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 pt-3 pl-9">
          {skills.map((skill, index) => (
            <li key={index} className="flex">
              <Tag>{skill}</Tag>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function SectionContainer({ section }: { section: ExperienceSection }) {
  return (
    <div className="scroll-mt-14 space-y-4 py-4 border-b border-line last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="flex size-6 shrink-0 items-center justify-center select-none">
          {section.website ? (
            <a
              href={section.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center size-6 rounded-full hover:opacity-75 transition-opacity"
            >
              {section.id === 'parkar' ? (
                <img
                  src="https://cdn.prod.website-files.com/66fa50f0631f1401a2a41200/6756dfa69388c348de24fe50_Fav%20Icon.png"
                  alt="Parkar Icon"
                  className="size-5 object-contain rounded-sm"
                />
              ) : (
                <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
              )}
            </a>
          ) : section.id === 'parkar' ? (
            <img
              src="https://cdn.prod.website-files.com/66fa50f0631f1401a2a41200/6756dfa69388c348de24fe50_Fav%20Icon.png"
              alt="Parkar Icon"
              className="size-5 object-contain rounded-[2px]"
            />
          ) : (
            <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          )}
        </div>

        <h3 className="text-lg leading-snug font-semibold font-geist">
          {section.website ? (
            <a
              href={section.website}
              target="_blank"
              rel="noopener noreferrer"
              className="relative before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-current before:content-[''] before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] hover:before:origin-left hover:before:scale-x-100"
            >
              {section.name}
            </a>
          ) : (
            section.name
          )}
        </h3>

        {section.isCurrentEmployer && (
          <span className="relative flex items-center justify-center">
            <span className="absolute inline-flex size-3 animate-ping rounded-full bg-info opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-info" />
            <span className="sr-only">Current Employer</span>
          </span>
        )}
      </div>

      <div className="relative space-y-4 pl-0">
        {section.items.map((item) => (
          <Item key={item.id} item={item} icon={<Code />} />
        ))}
      </div>
    </div>
  )
}

function EducationContainer({ educations }: { educations: EducationItem[] }) {
  return (
    <div className="pt-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex size-6 shrink-0 items-center justify-center select-none">
          <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        </div>
        <h3 className="text-lg font-semibold font-geist">Education</h3>
      </div>
      <div className="relative space-y-6">
        {educations.map((education, index) => (
          <div key={education.id} className="relative">
            {index < educations.length - 1 && (
              <div
                className="absolute left-3 top-8 bottom-[-2.5rem] w-px bg-border"
                aria-hidden="true"
              />
            )}
            <Item item={education} icon={<GraduationCap />} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function Experience() {
  return (
    <Panel id="experience">
      <PanelHeader>
        <PanelTitle>Experience</PanelTitle>
      </PanelHeader>

      <PanelContent className="space-y-0">
        {/* Work Experience */}
        {EXPERIENCES.map((section) => (
          <SectionContainer key={section.id} section={section} />
        ))}

        {/* Education Section */}
        <EducationContainer educations={EDUCATION} />
      </PanelContent>
    </Panel>
  )
}
