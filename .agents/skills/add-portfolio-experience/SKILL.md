---
name: add-portfolio-experience
description: Add or update a work, internship, education, volunteering, or student organization entry in the portfolio experience timeline. Use for experience records and their optional detail pages.
---

# Add portfolio experience

## Gather the missing details

Read `lib/content.ts` and check for an existing entry about the same role or organization. Use what the user has already provided. Ask for the missing essentials together:

- The organization and role, degree, or activity.
- The date or start and end dates, including whether the experience is ongoing. Ask about separate intervals if the role had a break. Use the date precision the user provides.
- What the user worked on, their personal contributions, and any outcomes they can share. Distinguish their contributions from the team's work.
- The technologies or tools they used. Ask which ones to highlight and accept that some experiences have no relevant stack.

Ask about context, a notable challenge, a result, or a public link when it would make the entry clearer. Suggest useful screenshots, videos, or project links when they substantiate the work and can be shared publicly. Keep optional details proportional to the experience, and use only confirmed claims and metrics.

## Add the entry

- Add or update the record in `lib/content.ts` in the appropriate timeline position. Follow the surrounding date formatting and avoid creating duplicate entries. The homepage timeline in `components/ui/timeline-01.tsx` renders `records` in array order.
- Write a concise summary focused on the user's contribution. Recommend a detail page when there is enough distinct material to tell a useful story. Confirm the scope with the user before creating a page under `app/(portfolio)/experience/`. Link it from the timeline with a descriptive label.
- Use the existing `TechStack` component on a detail page when the stack adds context. For a timeline-only entry, include the most relevant tools in the summary if they help explain the work. Link to an existing case study rather than duplicating it.

Run `npm run typecheck` and `npm run build`. Check that the timeline shows the correct dates, role, summary, and order. Verify any detail page links and media references.
