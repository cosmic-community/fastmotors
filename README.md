# FastMotors Docs

![App Preview](https://imgix.cosmicjs.com/66ea1280-5dc6-11f1-afa1-8fef9f8c6f3c-autopilot-photo-1461749280684-dccba630e2f6-1780324213658.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern documentation site for **FastMotors**, powered by [Cosmic](https://www.cosmicjs.com). Documentation pages are organized by section, with version info and a full changelog — all managed in your Cosmic bucket.

## Features

- 📚 **Documentation pages organized by section** with custom ordering
- 🧭 **Sticky sidebar navigation** grouped by section
- 🏷️ **Version badges** on every doc page
- 📋 **Changelog** with color-coded change types (Added, Changed, Fixed, etc.)
- 🔍 Clean, responsive reading layout optimized for long-form docs
- ⚡ Server-rendered with Next.js App Router for fast loads
- 🌗 Modern, accessible UI built with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a1d973eebf42ceaaf385555&clone_repository=6a1d980cebf42ceaaf38558f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a documentation site with documentation pages organized by section, version info, and a changelog.
>
> User instructions: a"

### Code Generation Prompt

> Build a Next.js application for a content management system called "FastMotors". The content is managed in Cosmic CMS with the following object types: sections, doc-pages, changelog-entries. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: a

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 18+)
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `sections`, `doc-pages`, and `changelog-entries` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all doc pages with their connected section (depth 1)
const { objects: docPages } = await cosmic.objects
  .find({ type: 'doc-pages' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Get a single doc page by slug
const { object } = await cosmic.objects
  .findOne({ type: 'doc-pages', slug: 'getting-started' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads three object types from your Cosmic bucket:

- **sections** — groups for documentation (`name`, `description`, `display_order`)
- **doc-pages** — individual docs (`title`, `content`, `section`, `version`, `page_order`)
- **changelog-entries** — release notes (`version`, `release_date`, `change_type`, `details`)

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — recommended for Next.js. Set environment variables in the dashboard.
- **Netlify** — works with the Next.js runtime.

Set these environment variables in production:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
<!-- README_END -->