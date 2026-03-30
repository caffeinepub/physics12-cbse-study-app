# Physics12 - CBSE Study App

## Current State
New project, no existing application code.

## Requested Changes (Diff)

### Add
- Full Class 12 CBSE Physics chapter database (all 15 chapters from NCERT)
- Each chapter has: title, chapter number, topics/subtopics, detailed NCERT explanations, key concepts, formulas
- Revision notes per chapter: definitions, key formulas, quick tips
- PYQ bank: questions tagged by chapter, topic, exam type (Board/JEE Main/NEET/Other), year, difficulty (Easy/Medium/Hard)
- Progress tracking per chapter (stored in backend)
- Search across chapters and questions
- Filter PYQs by exam type, chapter, topic, year, difficulty

### Modify
N/A - new project

### Remove
N/A - new project

## Implementation Plan
1. Backend: Define data types for Chapter, Topic, Explanation, RevisionNote, PYQ, UserProgress
2. Backend: Seed all 15 Class 12 Physics chapters with topics and sample content
3. Backend: APIs for getChapters, getChapter(id), getPYQs(filters), updateProgress, searchContent
4. Frontend: Sidebar navigation (Dashboard, NCERT Solutions, Revision Notes, PYQ Bank, Formulas)
5. Frontend: Dashboard with chapter cards showing progress
6. Frontend: Chapter detail page with NCERT explanations, revision notes, PYQ section
7. Frontend: PYQ Bank page with filters (exam type, chapter, topic, year, difficulty)
8. Frontend: Formulas quick-reference page
9. Frontend: Search functionality
