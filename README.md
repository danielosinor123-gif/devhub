# DevHub

**Where software projects become content.**

Not another GitHub clone. Not another social media app. DevHub is where developers SHOW what they build — the project, not the developer, is the hero.

---

## Features

### Demo-First Project Pages

Every project page puts the demo video front and center — a full-width video showcase (YouTube, Vimeo, mp4) with window controls. Below it: description, tech stack, AI analysis, and community content. The project is the hero.

### Feed Cards

Cards in the feed show the cover image prominently with a play button overlay if a demo video exists. Title, tagline, badges, creator avatar, and action buttons (Live Demo, Source Code, AI Summary) are all accessible from the card. Each card includes interactive **Like** (heart) and **Save** (bookmark) buttons with persisted state, and an episode badge when the project belongs to a series.

### User Accounts & Auth

Full email/password authentication:
- **Sign Up** at `/signup` — email, name, password
- **Sign In** at `/login` — email, password
- **JWT sessions** stored in httpOnly cookies (7-day expiry)
- **Middleware** protects `/upload` — redirects unauthenticated users to login
- Passwords hashed with bcrypt, users stored in `.data/users.json`

### Profile Settings

Edit your profile at `/settings`:
- **Profile picture upload** — upload any image file (auto-converted to base64) or paste a URL
- **Change name** and **bio**
- Auto-generated DiceBear avatar on signup if no image is provided

### User Profiles (`/profile/:id`)

Public profile pages showing the developer's avatar, bio, technologies, stats (followers, projects, total stars, total views, XP/level), achievements, and a list of their uploaded projects.

### Saved & Liked Projects (`/saved`)

A personal collection page with tabs for **Liked**, **Saved**, and **My Projects**. Displays counts and filters projects by the authenticated user's interactions.

### Code Analysis (Client-Side)

When you upload a project folder, DevHub reads every file through the browser File API — **code never leaves your machine**:

1. Language detection from file extensions
2. Line counting (code, comments, blanks)
3. Function/class name extraction
4. Framework detection from import statements (React, Vue, PyTorch, etc.)
5. README.md and package.json parsing
6. Entry point detection (main.ts, index.py, etc.)
7. Project purpose inference from function names, class names, imports, and directory structure

Results include scores for Complexity, Innovation, UI, and Code Quality — all derived from actual file contents, not heuristics.

### Project Upload / Creation Pipeline

**Full-page wizard** (`/upload`): 4-step pipeline — Demo (video URL), Details (title, tagline, description, category, difficulty, technologies, links), Code (optional drag-and-drop project analysis), Publish (preview + publish).

**Quick-create modal**: A 6-step modal with brand color picker, hero showcase type selector (image/video/demo/animated), suggested tech tags, logo URL, and toggles for enabling development series and feature highlights.

### Smart Feed

Curated tabs: Trending · Latest · Hidden Gems · Most Beautiful · AI Projects · Most Creative · Open Source. Includes a **Featured Project Hero** banner, **Stats Bar** (total projects, stars, creators), a **Trending Bar** of scrolling project cards, and a **Sidebar** with community list, trending tags, and a top-5 leaderboard by XP.

### Search (`/search`)

Natural-language-aware search with **suggestion chips** (React dashboards, Machine learning projects, etc.), real-time filtering across title, tagline, description, technologies, creator name, and category, with result count display.

### Algorithmic Analysis

Each project gets auto-generated analysis with:
- Summary and architecture overview
- Complexity, Innovation, UI, and Code Quality scores
- Performance & security suggestions
- Learning difficulty and time-to-build estimates
- Target audience and monetization ideas
- Accessibility report, scalability analysis, and business potential

Also available via dedicated `/api/analyze` endpoint.

### Tech Stack Visualization

Color-coded technology badges on every project page.

### Community

- **Reviews** — Leave ratings (1-5 stars) and comments on projects, persisted per project
- **DevLogs** — Development diary entries with day-by-day progress and dedicated `/devlog/[id]` page
- **Contributors** — List of project contributors with roles and contribution counts
- **Roadmap** — Planned, in-progress, and completed milestones
- **Versions** — Version history with changelogs
- **Build Log** — Chronological timeline of project milestones (created, feature, release, fix, etc.)
- **Documentation** — Multi-page documentation browser with sidebar navigation
- **Feature Highlights** — Feature showcase grid with status indicators and code snippets
- **Live Preview** (`/live/[id]`) — Embedded live demo environment with window controls and screenshot gallery

### Series & Episodes

Group projects into series with episode numbers, thumbnails, video content, and duration. Browse episodes via the **Series Browser** component.

### Discover & Navigation

- `/discover` — Community hubs for every technology
- `/search` — Smart search with suggestions
- `/project/[id]` — Full project detail with hero, analysis, reviews, roadmap, versions, etc.
- `/community/[id]` — Dedicated community pages with filtered project feeds
- `/live/[id]` — Live preview environment for projects
- `/devlog/[id]` — Development diary timeline
- `/profile/[id]` — Public developer profiles
- `/saved` — Personal collection (liked, saved, your projects)

### Dedicated API Endpoints

- `GET /api/projects` — List all projects (with optional `?id` filter)
- `POST /api/projects` — Create a new project
- `GET /api/analyze?id=` — Server-side algorithmic analysis
- `POST /api/user/like` — Toggle like on a project (persisted)
- `POST /api/user/save` — Toggle bookmark on a project (persisted)

### Rich Project Schema

Each project supports: `heroShowcase` (type + URL), `mediaGallery`, `documentation` (multi-page), `features` (highlight grid with code snippets), `buildLog` (typed timeline), `discussions`, `devlogs`, `contributors`, `reviews`, `versions`, `roadmap`, `screenshots`, `brandColor`, `logo`, `badges`, `downloadUrl`, and `forks`.

### Live Preview Environment

A dedicated `/live/[id]` page that renders a window-frame mockup of the project's live URL with a screenshot gallery below.

---

## Architecture

```
src/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (auth)/signup/         # Signup page
│   ├── api/
│   │   ├── auth/              # login, signup, logout, me, update
│   │   ├── projects/          # GET (list/filter), POST (create)
│   │   ├── analyze/           # GET — server-side analysis
│   │   └── user/
│   │       ├── like/          # POST — toggle like
│   │       └── save/          # POST — toggle bookmark
│   ├── project/[id]/          # Project detail page
│   ├── upload/                # Upload wizard
│   ├── settings/              # Profile settings
│   ├── discover/              # Community hubs
│   ├── search/                # Smart search with suggestions
│   ├── saved/                 # Liked/saved/my-projects
│   ├── profile/[id]/          # Public developer profile
│   ├── community/[id]/        # Community detail page
│   ├── live/[id]/             # Live preview environment
│   ├── devlog/[id]/           # Dev diary timeline
│   ├── loading.tsx            # Loading skeleton
│   └── not-found.tsx          # 404 page
├── components/
│   ├── feed/                  # ProjectCard, FeedTabs, TrendingBar, Sidebar
│   ├── project/               # ProjectHero, TechStack, AlgorithmicAnalysis,
│   │                          # Reviews, Contributors, Devlog, Roadmap,
│   │                          # Versions, SeriesBrowser, BuildLog,
│   │                          # Documentation, FeatureShowcase
│   ├── layout/                # Navbar (with user menu), Footer
│   ├── upload/                # UploadModal (6-step quick-create)
│   └── ui/                    # GlassCard, Button, Badge, etc.
├── lib/
│   ├── auth.ts                # JWT + bcrypt utilities
│   ├── AuthContext.tsx         # Client-side auth with toggleLike/toggleSave
│   ├── userStore.ts           # User persistence (.data/users.json)
│   ├── ProjectContext.tsx      # Project state (fetch, create)
│   ├── codeAnalyzer.ts        # Client-side code analysis engine
│   ├── analysis.ts            # Server-side algorithmic analysis engine
│   ├── types.ts               # Full TypeScript interfaces
│   ├── store.ts               # Project persistence (.data/projects.json)
│   ├── data.ts                # Seed data + communities
│   ├── api.ts                 # API client helpers
│   └── utils.ts               # Shared utilities
└── middleware.ts               # Route protection (/upload)
```

---

## Design

- Premium dark theme with glassmorphism
- Smooth Framer Motion animations
- Futuristic gradients
- Apple-quality polish
- Minimal, clutter-free interface
- Custom 404 page and loading skeleton

---

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion**
- **bcryptjs** — password hashing
- **jsonwebtoken** — session tokens
- **DiceBear** — auto-generated avatars

---

## Getting Started

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`

---

## Roadmap Ideas

- **Comments on projects** — nested discussion threads per project
- **Series tracking** — mark episodes as watched
- **Project cloning** — "Use as template" button
- **Screenshot upload** — upload images during project creation (not just URLs)
- **Activity feed** — recent uploads, likes, reviews in a timeline
- **OAuth login** — Google/GitHub sign-in
