# Contributing to Website Chatbot Generator

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors.

### Expected Behavior

- Be respectful and professional
- Accept constructive criticism
- Focus on what's best for the project
- Show empathy towards others

## Getting Started

1. **Fork the Repository**

   ```bash
   git clone https://github.com/yourusername/website-chatbot-generator.git
   ```

2. **Install Dependencies**

   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd frontend
   npm install
   ```

3. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Process

### Backend Development

1. Create new files in appropriate directories:

   - Controllers in `backend/src/controllers/`
   - Services in `backend/src/scraping/`, `backend/src/embeddings/`, etc.
   - Utilities in `backend/src/utils/`

2. Follow the existing architecture patterns

3. Add tests for new functionality

### Frontend Development

1. Create components in `frontend/src/components/`
2. Create pages in `frontend/src/pages/`
3. Follow React best practices
4. Use TailwindCSS for styling

## Coding Standards

### JavaScript/JSX

- Use ES6+ syntax
- Use async/await for asynchronous code
- Use destructuring where appropriate
- Keep functions small and focused
- Add JSDoc comments for complex functions

**Example:**

```javascript
/**
 * Generate embeddings for content chunks
 * @param {Array} contentChunks - Array of content chunks
 * @returns {Promise<Array>} Array of embedded data
 */
async function generateEmbeddingsForContent(contentChunks) {
  // Implementation
}
```

### React Components

- Use functional components with hooks
- Keep components small and reusable
- Use meaningful prop names
- Add PropTypes or TypeScript types

**Example:**

```jsx
const ChatBubble = ({ message, isUser, sources = [] }) => {
  // Component logic
};
```

### File Naming

- Use camelCase for JavaScript files: `scrapingService.js`
- Use PascalCase for React components: `ChatBubble.jsx`
- Use kebab-case for CSS files: `chat-bubble.css`

### Code Formatting

- Use 2 spaces for indentation
- Add semicolons
- Use single quotes for strings
- Add trailing commas in objects/arrays

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(scraping): add support for JavaScript-rendered pages

- Implement Puppeteer scraper
- Add dynamic content detection
- Update scraping service to choose appropriate scraper

Closes #123
```

```bash
fix(chat): resolve streaming response issue

Fix bug where streaming responses were cut off prematurely

Fixes #456
```

## Pull Request Process

### Before Submitting

1. **Update Documentation**

   - Update README if adding features
   - Add/update API documentation
   - Update inline code comments

2. **Test Your Changes**

   ```bash
   # Backend
   npm test

   # Frontend
   npm test
   ```

3. **Check Code Quality**

   - No console.log statements in production code
   - No commented-out code
   - All imports are used

4. **Update CHANGELOG** (if applicable)

### Submitting a Pull Request

1. **Push to Your Fork**

   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request**

   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

3. **PR Template**

   ```markdown
   ## Description

   Brief description of changes

   ## Type of Change

   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing

   - [ ] Tests pass locally
   - [ ] Added new tests

   ## Screenshots (if applicable)

   ## Checklist

   - [ ] Code follows project style
   - [ ] Documentation updated
   - [ ] No console errors
   ```

### Review Process

1. At least one maintainer will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged

## Development Guidelines

### Adding a New Feature

1. **Plan the Feature**

   - Discuss in an issue first
   - Get feedback from maintainers

2. **Implement**

   - Follow existing patterns
   - Keep changes focused
   - Add tests

3. **Document**
   - Update relevant docs
   - Add code comments
   - Update API documentation if needed

### Fixing a Bug

1. **Reproduce the Bug**

   - Create a test case
   - Document steps to reproduce

2. **Fix**

   - Make minimal changes
   - Add regression test
   - Document the fix

3. **Verify**
   - Test thoroughly
   - Check for side effects

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### Manual Testing

1. Start both servers
2. Test the complete workflow
3. Check browser console for errors
4. Test edge cases

## Questions?

- Open an issue for questions
- Join our discussions
- Contact maintainers

Thank you for contributing! 🎉
