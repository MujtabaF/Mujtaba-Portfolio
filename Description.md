# Mujtaba Portfolio — Technical Description

## Purpose

A **static personal portfolio** site for **Mujtaba Fatah Mohammed** — Computing Science student positioning toward **software development**, **cybersecurity**, and related interests. The shipped entry point is **`index-fixed.html`** with **`style-final.css`** and **`app-updated.js`** (naming suggests iterative refinement).

Use this for **frontend portfolio**, **responsive design**, and **content strategy** interviews.

---

## Files

| File | Role |
|------|------|
| `index-fixed.html` | Single-page site: nav, hero, about, experience, projects, skills, education, hobbies, contact |
| `style-final.css` | Full visual design, layout grids, dark mode considerations, animations |
| `app-updated.js` | Mobile nav, smooth scroll, active link highlighting, scroll-driven header, fade-in animations |
| `Personal Logo.svg` | Brand mark in header and hero |
| `SFU_horizontal_reversed_colour_rgb.svg` | Institutional branding |
| `IBM_logo.svg`, `aws-svgrepo-com.svg` | Skill/affiliation icons (as used in markup) |
| `Mujtaba Fatah Mohammed CO-OP Resume (PDF).pdf` | Linked for download (referenced in HTML — file may or may not be in repo) |
| `Personal Pic.jpeg` | About section photo (referenced in HTML) |

---

## Information architecture (`index-fixed.html`)

**Header / nav (`#navMenu`):**

- Anchor links: Home, About, Experience, Projects, Skills, Education, Hobbies, Contact
- **Hamburger** `#navToggle` for small screens

**Hero (`#home`):**

- Logo, name, subtitle (**note:** HTML contains typo “Software Develop” vs Developer), location (Vancouver, BC)
- CTAs: Contact Me, **Download Resume** (direct file link)

**About (`#about`):**

- Narrative: languages (C++, Python, JavaScript), domains (web, systems, cybersecurity), interests (embedded, Linux, AI/ML, cloud), co-op intent
- Image column with personal photo

**Experience (`#experience`):**

- **Technical Work Experience** — e.g. Website Developer Intern at Omny-Idealabs (India), bullets on HTML/CSS/JS, SSL/security, APIs/UI
- **Other Work Experience** — e.g. CTP Manager, orientation programs, leadership

**Projects (`#projects`):**

- Project cards with titles, descriptions, tech tags, links (GitHub/demo) — content is portfolio-specific

**Skills (`#skills`):**

- Grouped categories (languages, frameworks, tools) with visual treatment

**Education (`#education`):**

- SFU Computing Science, timelines, relevant coursework or achievements

**Hobbies (`#hobbies`):**

- Personal interests for culture fit

**Contact (`#contact`):**

- Per `app-updated.js` comment: **contact form removed** in favor of **resume download** or static contact methods (email/social as in HTML)

---

## JavaScript behavior (`app-updated.js`)

### Mobile navigation

- Toggle `active` on `#navMenu` and `#navToggle`
- Close menu when any `.nav__link` clicked

### Smooth scrolling

- On nav link click: `preventDefault`, compute target section `offsetTop` minus **header height**, `window.scrollTo({ behavior: 'smooth' })`

### Active section highlighting

- **`updateActiveNavLink`** on scroll: compares `scrollY` against each `section`’s top/bottom; adds `active` class to matching nav link, removes from others

### Header background

- **`updateHeaderBackground`:** after 50px scroll, increases opacity / solid background; respects **`prefers-color-scheme: dark`** for dark-tinted header

### Scroll animations

- **`animateOnScroll` / `initScrollAnimations`:** targets `.timeline__item`, `.project__card`, `.skill__category`, `.education__item`, `.award__item`  
- Adds `fade-in` and `visible` classes when element enters viewport threshold (~150px from bottom)

### Other handlers

- File may include **theme toggle**, **lazy loading**, or **external link** handling — read remainder of `app-updated.js` for complete list

---

## CSS (`style-final.css`)

- **Layout:** CSS variables or consistent spacing scale; container max-width; section padding
- **Typography:** Hierarchy for `.section__title`, body text, timeline dates
- **Components:** Buttons (primary/outline), project cards, skill chips, timeline vertical line
- **Motion:** Keyframes for hero shapes (`.floating-shapes`, `.shape--n`)
- **Responsive:** Breakpoints for nav collapse, grid reflow
- **Dark mode:** Media query or class-based (match JS header logic)

---

## Assets and branding

- **SVG logos** scale cleanly on retina
- **External PDF** resume — ensure file present when deploying
- **IBM / AWS** icons imply certifications or familiarity — align talking points with actual credentials

---

## Deployment

- **Pure static** — host on GitHub Pages, Netlify, Cloudflare Pages, or S3+CloudFront
- **Paths:** relative links work if all assets co-located
- **HTTPS:** required for modern browser features and professional appearance

---

## How to summarize by role

- **Frontend:** Single-page app behavior without frameworks; intersection observers; accessible nav patterns
- **Content design:** STAR-style bullets in experience; project cards for scannable proof
- **Personal brand:** Consistent logo, institutional affiliation (SFU), location

---

## Maintenance checklist

- Fix subtitle typo if still present
- Verify all **href** targets exist (PDF, GitHub links)
- Run **Lighthouse** for accessibility (contrast, alt text on images)
- Keep **projects** section synced with GitHub repos you want recruiters to open
