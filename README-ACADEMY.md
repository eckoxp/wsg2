# حراسات الوطن ٢ — Academy layout concept
Independent local variant of the existing Watan project. The public home page, bilingual navigation and footer are adapted to the visual structure of https://academy.ncsa.gov.qa/en using Watan's existing names, media, colors and content. The existing detail pages, admin code and backend interfaces are retained; no production database configuration or Git remote was copied. No deployment has been performed.

## Local preview
Run `npm run dev -- --hostname 127.0.0.1 --port 3283`.
Arabic: http://127.0.0.1:3283/ar
English: http://127.0.0.1:3283/en

Production build: `npm run build`, then `npm run start -- --hostname 127.0.0.1 --port 3283`.
