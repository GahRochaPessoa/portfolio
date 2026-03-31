# Design: Markdown-based Blog Feature

## 1. File Structure

Posts will be stored as:
`content/blog/[locale]/[slug].md`

Example:
`content/blog/en/modern-web-dev.md`
`content/blog/pt-BR/desenvolvimento-web-moderno.md`

## 2. Data Fetching

A utility module `src/lib/blog.ts` will:
- List files in the locale-specific directory.
- Read file content using `fs` and parse frontmatter using `gray-matter`.
- Use `remark` and `remark-html` to convert Markdown body into HTML strings.

## 3. Pages

### 3.1 Blog Index (`src/app/[locale]/blog/page.tsx`)
- Fetches all posts for the current locale.
- Displays a list of post cards with titles, dates, and snippets.

### 3.2 Blog Post (`src/app/[locale]/blog/[slug]/page.tsx`)
- Fetches a single post by slug and locale.
- Renders the HTML content inside a styled container.

## 4. Components

- **PostCard:** A small preview of a blog post.
- **MarkdownRenderer:** A container with CSS classes to style Markdown-generated HTML (e.g., typography).
