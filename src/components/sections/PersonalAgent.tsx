import { personalAgent } from '@/content/projects'
import { Card, Section, SectionHeader, StatusPill } from '../ui'

// A coming soon placeholder until there is an agent to show.
export function PersonalAgent() {
  return (
    <Section id="agent" theme="white" density="compact">
      <Card surface="paper" pad="lg">
        <SectionHeader id="agent" tone="light" eyebrow="Personal agent" title={personalAgent.title} lead={personalAgent.summary} />
        <div className="mt-8">
          <StatusPill status={personalAgent.status} tone="light" />
        </div>
      </Card>
    </Section>
  )
}
