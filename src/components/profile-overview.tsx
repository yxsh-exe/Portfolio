import { Briefcase, EnvelopeOpen, GenderMale, Lightbulb, MapPin, Phone } from "phosphor-react"

export function ProfileOverview() {
  return (
    <div className="space-y-4 p-4 w-full overflow-hidden">
      <OverviewItem>
        <OverviewIcon>
          <Briefcase size={16} />
        </OverviewIcon>
        <OverviewContent>
          Software Developer
        </OverviewContent>
      </OverviewItem>

      <OverviewItem>
        <OverviewIcon>
          <Lightbulb size={16} />
        </OverviewIcon>
        <OverviewContent>
          Intern <OverviewLink href="https://parkar.in">@Parkar</OverviewLink>
        </OverviewContent>
      </OverviewItem>

      <OverviewItem>
        <OverviewIcon>
          <MapPin size={16} />
        </OverviewIcon>
        <OverviewContent>
          <OverviewLink href="https://maps.google.com/?q=Ahmedabad,Gujarat,India">
            Ahmedabad, Gujarat, India
          </OverviewLink>
        </OverviewContent>
      </OverviewItem>

      <OverviewItem>
        <OverviewIcon>
          <Phone size={16} />
        </OverviewIcon>
        <OverviewContent>
          <OverviewLink href="tel:+919157657585">+91 9157657585</OverviewLink>
        </OverviewContent>
      </OverviewItem>

      <OverviewItem>
        <OverviewIcon>
          <EnvelopeOpen size={16} />
        </OverviewIcon>
        <OverviewContent>
          <OverviewLink href="mailto:work.ybansod@gmail.com">work.ybansod@gmail.com</OverviewLink>
        </OverviewContent>
      </OverviewItem>

      <OverviewItem>
        <OverviewIcon>
          <GenderMale size={16} />
        </OverviewIcon>
        <OverviewContent>he/him</OverviewContent>
      </OverviewItem>
    </div>
  )
}

function OverviewItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 font-mono text-sm text-muted-foreground transition-colors duration-300 ease-in-out">
      {children}
    </div>
  )
}

function OverviewIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-4 flex size-6 shrink-0 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted ring-1 ring-line ring-offset-1 ring-offset-background">
      <span className="[&_svg]:size-4 [&_svg]:text-muted-foreground">
        {children}
      </span>
    </div>
  )
}

function OverviewContent({ children }: { children: React.ReactNode }) {
  return <p className="font-sans transition-colors duration-300 ease-in-out">{children}</p>
}

function OverviewLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? "_blank" : undefined}
      rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
      className="relative text-muted-foreground hover:text-foreground transition-colors before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-current before:content-[''] before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] hover:before:origin-left hover:before:scale-x-100"
    >
      {children}
    </a>
  )
}
