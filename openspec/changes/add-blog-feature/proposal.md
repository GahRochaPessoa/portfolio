# Proposal: Markdown-based Blog Feature

## 1. Context & Motivation

The user wants to share technical knowledge and updates through a blog. The blog should be easy to maintain by simply uploading or creating Markdown files in the repository.

## 2. Goals

- **Content Creation:** Enable blog posts via `.md` files in the `content/blog/` directory.
- **i18n Support:** Support both English and Portuguese versions of the same or different posts.
- **Metadata:** Support frontmatter for titles, dates, and descriptions.
- **SEO:** Ensure each post has its own unique URL (e.g., `/blog/my-first-post`).

## 3. Scope

- **Affected Areas:** New blog route, content storage, utility functions for parsing files.
- **Out of Scope:** External CMS integration (keeping it simple and file-based).

## 4. Expected Outcome

A fully functional blog where adding a file like `content/blog/en/post-name.md` automatically generates a new page at `/en/blog/post-name`.
