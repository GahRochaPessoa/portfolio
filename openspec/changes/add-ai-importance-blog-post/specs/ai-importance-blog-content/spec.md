## ADDED Requirements

### Requirement: Localized AI importance article
The system SHALL provide a new blog article about the importance of AI in modern life in both English and Portuguese content directories.

#### Scenario: Localized content exists
- **WHEN** the blog content loader scans `content/blog/en/` and `content/blog/pt-BR/`
- **THEN** it finds one new AI-focused article file in each locale with valid metadata and markdown body

### Requirement: Humorous and accessible narrative style
The article content SHALL explain AI value through a funny story and maintain easy readability for non-expert readers.

#### Scenario: Reader-friendly storytelling
- **WHEN** a user opens the article page
- **THEN** the article presents a coherent humorous narrative and clearly communicates practical reasons AI matters today

### Requirement: Compatibility with existing blog rendering flow
The new article SHALL follow the existing blog post format so it can be listed and rendered without code changes.

#### Scenario: Blog integration without platform changes
- **WHEN** the blog index and post detail pages render content
- **THEN** the new AI article appears and renders correctly using the current blog routing and markdown pipeline
