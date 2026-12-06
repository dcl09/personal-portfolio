'use client'

import Link from 'next/link'
import { records } from '@/lib/content'
import Timeline from '@/components/ui/timeline-01-utils/timeline'

export default function TimelineBlock01() {
  return (
    <section
      className="experience-timeline"
      id="experience"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title">Experience & education</h2>
      <Timeline
        items={records.map((record) => ({
          date: record.dates,
          title: record.title,
          alignSummaryWithTitle: record.alignSummaryWithTitle,
          description: (
            <>
              {record.role && (
                <p className="experience-story-role">{record.role}</p>
              )}
            </>
          ),
          content: (
            <div className="experience-story-notes">
              <p>{record.summary}</p>
              {record.link && (
                <Link className="experience-story-link" href={record.link.href}>
                  {record.link.label}{' '}
                  <span data-arrow="diagonal" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              )}
            </div>
          ),
        }))}
      />
    </section>
  )
}
