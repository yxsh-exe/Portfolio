import { Markdown } from '@/components/markdown'
import { ProseNormal } from '@/components/ui/typography'
import { Panel, PanelContent, PanelHeader, PanelTitle } from './ui/panel'

const ABOUT_CONTENT = `
- **Software Developer** since 2023. Building/Breaking things that actually work. **(I'm tired,boss)**
- Perpetually writing code and fixing bugs I created yesterday. It's a cycle but hey, at least the code works... sometimes.<br> **(We are back <-> It's so over)**
- Equally passionate about making music and shipping code. Neither one is making me rich.
- Learning new tech, experimenting with ideas & rotting away.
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
