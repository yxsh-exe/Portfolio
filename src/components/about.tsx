import { Markdown } from '@/components/markdown'
import { ProseNormal } from '@/components/ui/typography'
import { Panel, PanelContent, PanelHeader, PanelTitle } from './ui/panel'

const ABOUT_CONTENT = `
- **Software Developer** since 2023. Focused on building scalable applications and robust solutions.
- Passionate about writing clean, maintainable code and solving complex technical challenges.
- Dedicated to continuous learning and staying updated with modern technologies.
- Enthusiastic about contributing to impactful projects and collaborating with engineering teams.
`

export function About() {
  return (
    <Panel id="about">
      <PanelHeader>
        <PanelTitle>About</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ProseNormal className="font-geist">
          <Markdown>{ABOUT_CONTENT}</Markdown>
        </ProseNormal>
      </PanelContent>
    </Panel>
  )
}
