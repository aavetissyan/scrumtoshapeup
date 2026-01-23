# Content Editing Guide

This guide explains how to update the text content on scrumtoshapeup.com without needing to know code.

## Quick Reference: What to Edit

| What you want to change | File to edit |
|------------------------|--------------|
| Site title, subtitle, tagline | `content/site.json` |
| Author name, bio, contact info | `content/author.json` |
| Sidebar title | `content/site.json` |
| SEO description & keywords | `content/site.json` |
| Main guide text | See "Editing the Guide Content" below |

---

## File Structure

```
content/
  site.json          <- Site-wide settings (title, meta, sidebar)
  author.json        <- Author info, bio, contact buttons
  sections/          <- Guide content by section
    introduction.json
    shape-up-101.json
    part-1-migration.json
    part-2-communication.json
    part-3-bugs.json
    part-4-retrospectives.json
    part-5-playbook.json
    conclusion.json
```

---

## How to Edit JSON Files

JSON files use a simple format. Here's what you need to know:

1. **Text goes in double quotes**: `"Hello world"`
2. **Don't delete the quotes or colons**
3. **Be careful with commas** - every line except the last needs a comma

### Example: Changing the site title

Open `content/site.json` and find:
```json
{
  "title": "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
```

Change it to:
```json
{
  "title": "Your New Title Here",
```

### Common mistakes to avoid:
- Missing closing quote: `"Hello` (wrong) vs `"Hello"` (correct)
- Missing comma after a line (except the last line in a block)
- Extra comma on the last line before `}`

---

## Editing Specific Content

### Site Title & Subtitle
Edit `content/site.json`:
```json
{
  "title": "Your main page title",
  "subtitle": "A practical guide by Your Name",
  "tagline": "Your tagline here"
}
```

### Author Information
Edit `content/author.json`:
```json
{
  "name": "Your Name",
  "linkedIn": "https://www.linkedin.com/in/yourprofile/",
  "email": "your@email.com",
  "bio": {
    "title": "About the Author",
    "paragraph1": "Your bio paragraph 1...",
    "paragraph2": "Your bio paragraph 2..."
  }
}
```

### SEO Keywords & Description
Edit `content/site.json` under the `"meta"` section:
```json
"meta": {
  "description": "Your page description for search engines...",
  "keywords": ["keyword1", "keyword2", "keyword3"]
}
```

---

## Editing the Guide Content

The main guide text is in the section JSON files. Each file contains the text for that section.

### Section Files:

1. **`introduction.json`** - Opening paragraphs
2. **`shape-up-101.json`** - What is Shape Up, key concepts, comparison table
3. **`part-1-migration.json`** - Migration story, context, decision framework
4. **`part-2-communication.json`** - 11 communication principles
5. **`part-3-bugs.json`** - Bug philosophy, two types framework
6. **`part-4-retrospectives.json`** - Lightning Jam retrospectives
7. **`part-5-playbook.json`** - 90-day timeline, pitch template
8. **`conclusion.json`** - Closing thoughts

### Tips for editing section content:
- Look for `"paragraphs"` arrays to find the main text
- Items in arrays use `["item1", "item2"]` format
- Use `\"` to include quotes inside text (e.g., `"He said \"hello\""`)

---

## After Making Changes

After editing content files, you need to rebuild and deploy:

### 1. Test locally (optional)
```bash
npm run dev
```
Then open http://localhost:3000 to preview changes.

### 2. Build the site
```bash
npm run build
```

### 3. Commit and push to GitHub
```bash
git add .
git commit -m "Update content"
git push
```

The site will automatically update on GitHub Pages within a few minutes.

---

## Troubleshooting

### "Syntax error" when building
- Check that all quotes are closed: `"text"` not `"text`
- Check that commas are correct (no comma before `}` or `]`)
- Use a JSON validator: https://jsonlint.com/

### Changes not showing
- Make sure you saved the file
- Run `npm run build` again
- Clear your browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Need help?
If you break something, you can always restore from Git:
```bash
git checkout content/
```
This will undo all changes to the content folder.

---

## Advanced: Direct Component Editing

For more complex changes (adding new sections, changing layout), you may need to edit the React components directly:

| Component | File |
|-----------|------|
| Main guide content | `src/components/guide/GuideContent.tsx` |
| Author footer | `src/components/guide/AuthorFooter.tsx` |
| Sidebar | `src/components/guide/TableOfContents.tsx` |
| SEO metadata | `app/layout.tsx` |
| Structured data | `app/structured-data.tsx` |

These files use React/TypeScript. The text content is readable within the files - look for text inside `<p>`, `<h3>`, `<li>` tags.
