# Graph Report - Stacey Jennifer Makeup  (2026-12-22)

## Corpus Check
- Corpus is ~6,622 words - fits in a single context window. You may not need a graph.

## Summary
- 110 nodes · 176 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10

## God Nodes (most connected - your core abstractions)
1. `next` - 12 edges
2. `react` - 11 edges
3. `SITE` - 10 edges
4. `Home()` - 7 edges
5. `RootLayout()` - 6 edges
6. `Services()` - 5 edges
7. `scripts` - 4 edges
8. `ContactPage()` - 4 edges
9. `About()` - 3 edges
10. `BookingForm()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `Services()`  [EXTRACTED]
  src/app/page.js → src/components/Services.js
- `ServicesPage()` --calls--> `Services()`  [EXTRACTED]
  src/app/services/page.js → src/components/Services.js
- `ContactPage()` --calls--> `BookingForm()`  [EXTRACTED]
  src/app/contact/page.js → src/components/BookingForm.js
- `ContactPage()` --calls--> `Contact()`  [EXTRACTED]
  src/app/contact/page.js → src/components/Contact.js
- `ContactPage()` --calls--> `FAQ()`  [EXTRACTED]
  src/app/contact/page.js → src/components/FAQ.js

## Import Cycles
- None detected.

## Communities (11 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.18
Nodes (10): Home(), About(), BrandStrip(), highlights, Hero(), InstagramFeed(), realPhotos, duplicatedReviews (+2 more)

### Community 1 - "Community 1"
Cohesion: 0.21
Nodes (9): react, metadata, RootLayout(), Footer(), LoadingScreen(), Navbar(), navLinks, ScrollProgress() (+1 more)

### Community 2 - "Community 2"
Cohesion: 0.21
Nodes (5): next, features, quickLinks, trustSignals, SITE

### Community 3 - "Community 3"
Cohesion: 0.17
Nodes (12): dependencies, next@16.2.7, react@19.2.4, react-dom@19.2.4, name, private, scripts, build (+4 more)

### Community 4 - "Community 4"
Cohesion: 0.22
Nodes (8): ContactPage(), metadata, BookingForm(), serviceOptions, timeSlots, Contact(), FAQ(), faqs

### Community 5 - "Community 5"
Cohesion: 0.32
Nodes (5): GalleryPage(), metadata, Gallery(), images, tabs

### Community 6 - "Community 6"
Cohesion: 0.32
Nodes (5): metadata, ServicesPage(), categories, services, Services()

### Community 7 - "Community 7"
Cohesion: 0.38
Nodes (4): metadata, OffersPage(), offers, Offers()

### Community 8 - "Community 8"
Cohesion: 0.38
Nodes (4): metadata, TeamPage(), team, Team()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Community 2` to `Community 0`, `Community 1`, `Community 3`, `Community 6`, `Community 7`, `Community 8`?**
  _High betweenness centrality (0.369) - this node is a cross-community bridge._
- **Why does `react` connect `Community 1` to `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`?**
  _High betweenness centrality (0.273) - this node is a cross-community bridge._
- **Why does `SITE` connect `Community 2` to `Community 0`, `Community 1`, `Community 4`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._