---
name: add-portfolio-project
description: Add a project to the portfolio or review the homepage Selected work.
---

# Add a portfolio project

- Ask for the path to the local repository clone if it hasn’t been provided. Check the source for its features and stack.
- Search the clone for screenshots and videos. Inspect what they show, how clearly they read and whether they’re suitable for public use. Recommend a cover and supporting images or clips, with a brief reason for each. If the available media misses an important feature, suggest a specific screenshot or short recording to capture.
- Add the entry at the front of `projects` in `lib/content.ts`. Write a one-sentence summary and a one- or two-sentence description focused on what users can do with the product. Use verified public links and store the selected media in `public/images/projects/`.
- Change `featured` only when requested. The homepage shows the first three featured projects in list order.
