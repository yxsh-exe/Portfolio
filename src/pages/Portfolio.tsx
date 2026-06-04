import { cn } from "@/lib/utils"
import { Panel, PanelContent, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Separator } from "@/components/ui/separator"
import { ProfileOverview } from "@/components/profile-overview"
import { SocialLinks } from "@/components/social-links"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { ArrowUp } from "phosphor-react"
import { useState, useEffect } from "react"

export default function Portfolio() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 200)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="w-full overflow-x-clip">
      {/* Navbar */}
      <Separator className="h-4 border-none screen-line-bottom-md  " />
      <nav className="sticky top-0 z-50 bg-background">
        <div className="mx-auto border-x border-line screen-line-bottom md:max-w-4xl px-4 py-4 flex items-center justify-center">
          <div className="flex gap-8">
            {[
              { label: 'About', id: 'about' },
              { label: 'Experience', id: 'experience' },
              { label: 'Projects', id: 'projects' },
              { label: 'Stack', id: 'stack' },
            ].map(({ label, id }) => (
              <button
                key={id}
                onClick={() => {
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="text-sm font-medium transition-all text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="mx-auto md:max-w-4xl *:[[id]]:scroll-mt-22 ">
        {/* Profile Cover */}
        <div
          className={cn(
            // Size & Layout
            "aspect-2/1 select-none sm:aspect-3/1 border",
            // Flexbox centering
            "flex items-center justify-center",
            // Dithering SVG background
            "bg-contain bg-center bg-no-repeat "
          )}
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}dithering-effect.svg')` }}
        >
        </div>

        {/* Profile Header */}
        <div className="flex border border-line">
          {/* Avatar Section */}
          <div className="shrink-0 border-r border-line">
            <div className="mx-0.5 my-0.75">
              <img
                src={`${import.meta.env.BASE_URL}profile.png`}
                alt="Yash Bansod"
                className="size-30 sm:size-40 rounded-full ring-1 ring-border ring-offset-2 ring-offset-background select-none object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-1 flex-col">
            {/* Top Label */}
            <div className="flex grow items-end pb-1 pl-4">
              <div className="line-clamp-1 text-xs text-muted-foreground select-none">
                Software Engineer
              </div>
            </div>

            {/* Name & Title */}
            <div className="border-t border-line">
              <div className="flex items-center gap-2 pl-4 py-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Yash Bansod
                </h2>
              </div>

              <div className="border-t py-2 pl-4">
                <p className="text-sm text-muted-foreground">
                  Crafting modern web applications and intuitive digital experiences
                </p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="screen-line-top-md screen-line-bottom-md" />

        {/* Profile Overview Section */}
        <div className="border-l border-r border-line overflow-hidden">
          <ProfileOverview />
        </div>

        {/* Social Links Section */}
        <div className="overflow-hidden">
          <SocialLinks />
        </div>

        <Separator className="screen-line-top-md  screen-line-bottom-md" />

        {/* About Panel */}
        <About />

        <Separator className="screen-line-bottom-md" />

        {/* Experience Panel */}
        <Experience />

        <Separator className="screen-line-bottom-md" />

        {/* Projects Panel */}
        <Projects />

        <Separator />

        {/* Stack Panel */}
        <Panel id="stack">
          <PanelHeader>
            <PanelTitle>Stack</PanelTitle>
          </PanelHeader>
          <PanelContent>
            <div className="grid grid-rows-2 grid-flow-col gap-4 overflow-x-auto justify-start md:justify-center py-2 no-scrollbar">
              {[
                {
                  category: 'Languages & Runtime',
                  items: [
                    { name: 'TypeScript', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/typescript.svg' },
                    { name: 'JavaScript', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/js.svg' },
                    { name: 'Node.js', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/nodejs.svg' },
                    { name: 'Bun', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/bun.svg' },
                  ],
                },
                {
                  category: 'Frameworks & UI',
                  items: [
                    { name: 'React', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/react.svg' },
                    { name: 'Next.js', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/nextjs2-dark.svg' },
                    { name: 'Tailwind CSS', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/tailwindcss.svg' },
                    { name: 'shadcn/ui', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/shadcn-ui-dark.svg' },
                    { name: 'Radix UI', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/radixui-dark.svg' },
                    { name: 'Base UI', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/base-ui-dark.svg' },
                    { name: 'Redux', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/redux.svg' },
                    { name: 'React Router', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/react-router-dark.svg' },
                  ],
                },
                {
                  category: 'Databases & DevOps',
                  items: [
                    { name: 'Git', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/git.svg' },
                    { name: 'Docker', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/docker.svg' },
                    { name: 'MySQL', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/mysql.svg' },
                    { name: 'MongoDB', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/mongodb.svg' },
                    { name: 'Redis', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/redis.svg' },
                  ],
                },
                {
                  category: 'AI Tools',
                  items: [
                    { name: 'Claude', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/claude.svg' },
                    { name: 'Cursor', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/cursor-dark.svg' },
                    { name: 'ChatGPT', icon: 'https://assets.chanhdai.com/images/tech-stack-icons/chatgpt-dark.svg' },
                  ],
                },
              ].flatMap(c => c.items).map(({ name, icon }) => (
                <div
                  key={name}
                  title={name}
                  className="flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <img src={icon} alt={name} className="size-8 object-contain shrink-0" />
                </div>
              ))}
            </div>
          </PanelContent>
        </Panel>

        <Separator className="screen-line-top screen-line-bottom border-line" />

        {/* Footer */}
        <footer className="border border-line text-center">
          {/* Credits line with bottom border */}
          <div className="px-4 py-6 border-b border-line">
            <p className="text-sm text-muted-foreground font-geist flex items-center justify-center flex-wrap gap-2">
              <span>
                Built by{' '}
                <a href="https://github.com/yxsh-exe" target="_blank" rel="noopener noreferrer" className="relative text-foreground transition-colors before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-current before:content-[''] before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] hover:before:origin-left hover:before:scale-x-100">
                  Yash Bansod
                </a>
              </span>
            </p>
          </div>

          {/* Social row — bordered cells */}
          <div className="flex items-center justify-center border-l border-line w-fit mx-auto">
            {[
              { label: 'GitHub', href: 'https://github.com/yxsh-exe', image: 'https://assets.chanhdai.com/images/link-icons/github.webp?v=2' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-bansod-b61471268/', image: 'https://assets.chanhdai.com/images/link-icons/linkedin.webp?v=2' },
              { label: 'X', href: 'https://x.com/Yash051104', image: 'https://assets.chanhdai.com/images/link-icons/x.webp?v=2' },
            ].map(({ label, href, image }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group relative flex items-center justify-center px-8 py-4 overflow-hidden border-r border-line h-[53px]"
              >
                <div className="absolute inset-x-0 bottom-0 h-0 bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:h-full z-0" />
                <span className="relative z-10 text-sm text-muted-foreground font-geist transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-6 group-hover:opacity-0">
                  {label}
                </span>
                <div className="absolute inset-0 z-10 flex items-center justify-center translate-y-6 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-0 group-hover:opacity-100">
                  <img src={image} alt={label} className="size-6 rounded-md select-none" />
                </div>
              </a>
            ))}
          </div>
        </footer>

        {/* Bottom spacer */}
        <div className="border border-line h-24" />
      </div>

      {/* Scroll to Top */}
      <div className="fixed inset-x-0 bottom-6 z-50 mx-auto w-full md:max-w-4xl pointer-events-none flex justify-end px-4 md:px-0">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className={cn(
            'pointer-events-auto mr-4 md:mr-6',
            'flex items-center justify-center size-9',
            'rounded-xl',
            'bg-zinc-900 border border-zinc-700',
            'text-zinc-300',
            'hover:border-zinc-400 hover:text-white',
            'transition-all duration-300',
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          )}
        >
          <ArrowUp className="size-4" weight="bold" />
        </button>
      </div>
    </div>
  )
}
