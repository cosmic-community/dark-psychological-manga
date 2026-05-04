# Dark Psychological Manga

![App Preview](https://imgix.cosmicjs.com/6fbe0070-47bd-11f1-a330-bd8a29342713-autopilot-photo-1509248961158-e54f6934749c-1777901437379.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A dark psychological manga website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Experience the story of Nani — a teenage boy whose reality begins to unravel — through cinematic character profiles and atmospheric manga panels.

## Features

- 🎬 Cinematic manga panel viewer with mood-based theming
- 👤 Detailed character profiles (Nani, Sara, Aman, Kiran, Maha)
- 🌌 Dark atmospheric homepage with story prologue
- 📖 Sequential panel-by-panel reading experience
- 🎨 Dynamic mood-based color theming per panel
- 🖼️ Optimized imagery via imgix
- 📱 Fully responsive dark design
- ⚡ Server-side rendering with Next.js 16

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f89f1228e1bd1510595286&clone_repository=69f8a04c28e1bd15105952f2)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Dark psychological manga style, cinematic lighting, emotional expressions, high detail anime characters, dramatic shadows, school environment, realistic faces, intense atmosphere, shallow depth of field, emotional storytelling, manga panel composition, slightly grainy ink texture. The user is rebuilding an existing website and provided these design notes: 📜 STORY PROMPT - A teenage boy named Nani sits alone in a quiet classroom after school. The room is empty except for fading sunlight coming through broken window blinds. Nani looks calm on the outside, but inside his mind is unstable and deep. He hears voices of doubt and fate whispering in his thoughts. He thinks about his friends: Sara, the girl he secretly cares about; Aman, his cheerful and close friend; Kiran, his logical companion; Maha, a mysterious girl who always observes everything silently. Nani smiles slightly, but it feels unnatural. He whispers to himself: 'I don't belong in their world… but I still want to stay in it.' Suddenly, a small distortion appears in the air near his hand—like reality bending for a split second. Nani notices it… and freezes. His eyes slowly change from normal calm to something deeper… as if he is hiding a dangerous truth about himself. End scene with Nani looking at his hand, questioning reality itself. Factor these preferences into the content structure."

### Code Generation Prompt

> Build a Next.js application for a website called "Dark psychological manga". The content is managed in Cosmic CMS with the following object types: characters, manga-panels. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Dark psychological manga style, cinematic lighting, emotional expressions, high detail anime characters, dramatic shadows, school environment, realistic faces, intense atmosphere, shallow depth of field, emotional storytelling, manga panel composition, slightly grainy ink texture.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Cosmic SDK**
- **imgix** for image optimization

## Getting Started

### Prerequisites

- Bun installed
- A Cosmic account with the bucket configured

### Installation

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Cosmic SDK Examples

```typescript
// Fetch all characters
const { objects } = await cosmic.objects
  .find({ type: 'characters' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch manga panels in order
const { objects } = await cosmic.objects
  .find({ type: 'manga-panels' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses two object types:
- **Characters** — name, role, personality, relationship, backstory, portrait, theme color
- **Manga Panels** — panel title, order, scene description, narration, mood, lighting style, panel image, featured characters

## Deployment

Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com). Set the following environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->