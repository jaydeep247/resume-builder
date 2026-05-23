# Resume Builder Project Flow

This repository is a resume builder application with a React + Vite frontend and a Node.js backend. The backend uses MongoDB for persistent data and Redis for fast caching/session-related workloads.

## Tech Stack

- Frontend: React.js, Vite, TanStack Router, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Cache / Session Layer: Redis
- AI APIs: Gemini, Grok

## High-Level Flow

```mermaid
flowchart LR
  U[User Browser] --> F[React + Vite Frontend]
  F --> R[Router / Pages]
  R --> A[Node.js + Express API]
  A --> M[MongoDB]
  A --> C[Redis]
  A --> AI[Gemini / Grok AI Services]
  M --> A
  C --> A
  A --> F
```

## How The App Works

1. The user opens the React + Vite app in the browser.
2. TanStack Router loads the correct screen, such as login, dashboard, resume builder, templates, or admin pages.
3. The frontend sends requests to the Node.js API for authentication, resume data, template data, and dashboard data.
4. The backend validates the request, applies business logic, and stores or reads data from MongoDB.
5. Redis is used for short-lived data such as caching, rate limiting, or session/token support.
6. If the user requests AI help, the backend can call Gemini or Grok for suggestions, content generation, or ATS improvements.
7. The backend returns JSON responses to the frontend.
8. The UI updates the editor, preview, or dashboard state based on the response.

## Request Flow Example

### 1. Login

- User enters email and password in the React login screen.
- Frontend sends credentials to `POST /api/auth/login`.
- Node.js verifies the user, hashes/password-checks credentials, and returns a token or session payload.
- Redis can store temporary session data or token-related cache.
- MongoDB stores the user profile and account record.

### 2. Resume Builder

- User opens the builder page.
- Frontend loads the active resume draft through the API.
- User edits personal info, experience, education, skills, projects, certifications, and languages.
- Frontend autosaves changes to the backend.
- Node.js persists the resume document in MongoDB.
- Redis can cache frequently accessed resume data or preview metadata.

### 3. Template Selection

- User chooses a resume template.
- Frontend requests the template list or template details from the backend.
- Node.js reads the template metadata from MongoDB.
- The selected template is applied in the preview and export flow.

## Layer Responsibilities

### React + Vite

- Handles the UI, routing, form state, and preview rendering.
- Sends API requests to the backend.
- Keeps the experience fast with Vite development and build tooling.

### Node.js + Express

- Exposes REST API endpoints.
- Handles authentication, validation, and business logic.
- Connects the frontend to MongoDB and Redis.

### MongoDB

- Stores users, resumes, templates, subscriptions, and analytics records.
- Works well for flexible resume section schemas.

### Redis

- Speeds up repeated reads.
- Supports caching, rate limiting, and short-lived auth/session data.
- Reduces load on MongoDB for frequent lookups.

### Gemini and Grok

- Provide AI-powered resume suggestions, rewrites, and content expansion.
- Can be routed through the backend so keys stay private.
- Can support ATS scoring, summary generation, and role-specific bullets.

## Feature Roadmap

This section captures the AI and product features that can be added to the current resume builder.

### Core AI Features

#### 1. ATS Score Checker

- Compare the resume against a pasted job description.
- Show an ATS score with keyword match, formatting issues, and missing skills.
- Highlight what should be improved before exporting or applying.

#### 2. Job Description Match

- Extract required skills, tools, and seniority from the job description.
- Show what the resume already covers and what is missing.
- Suggest edits for a better match.

#### 3. AI Bullet Generator

- Turn rough work notes into strong resume bullets.
- Let the user pick role type, tone, and seniority.
- Use Gemini or Grok to rewrite content in a professional style.

#### 4. AI Summary Generator

- Create a professional profile summary from the user’s experience.
- Offer styles such as concise, executive, or modern.
- Allow manual editing after generation.

#### 5. Cover Letter Generator

- Create a cover letter based on the resume and job description.
- Support editable drafts and export.
- Keep the tone consistent with the target role.

### Resume Quality Features

#### 6. Resume Improvement Suggestions

- Detect weak verbs, repeated phrases, long sentences, and gaps.
- Suggest stronger wording and better structure.
- Improve readability and impact.

#### 7. Template Customization

- Let users change colors, fonts, spacing, and section order.
- Keep templates ATS-friendly.
- Save multiple template presets.

#### 8. Export and Sharing

- Export as PDF first, with DOCX support later.
- Create shareable resume links.
- Make the final resume easy to send to recruiters.

### User Workflow Features

#### 9. Resume Version History

- Save multiple versions per resume.
- Compare older and newer edits.
- Restore a previous version when needed.

#### 10. Smart Job Tracking

- Save jobs the user applied to.
- Link each job to a tailored resume and cover letter.
- Track application status in one place.

#### 11. Interview Prep Assistant

- Generate likely interview questions from the resume and job description.
- Provide answer hints and STAR-format guidance.
- Help users prepare faster after applying.

### Admin and Analytics Features

#### 12. Admin Analytics

- Track AI usage, resume saves, exports, and template popularity.
- Show conversion metrics and user activity.
- Help identify the most valuable features.

### Recommended Build Order

1. ATS score checker
2. Job description match
3. AI bullet generator
4. AI summary generator
5. Cover letter generator
6. Resume improvement suggestions
7. Export and sharing
8. Template customization
9. Resume version history
10. Smart job tracking
11. Interview prep assistant
12. Admin analytics

## Suggested Folder Flow

- `frontend/` for the React + Vite application
- `backend/` for the Node.js API
- `backend/src/modules/auth` for authentication
- `backend/src/modules/resume` for resume CRUD
- `backend/src/modules/template` for template management

## MongoDB Reset

The backend stores users, resumes, and templates in MongoDB.

To reset the local database from scratch, run:

```bash
cd backend
npm run reset:db
```

If you are using Docker Compose and want a fully clean local database, you can also remove the `mongo_data` volume and start the stack again.

## Simple Architecture Summary

Browser -> React UI -> Express API -> MongoDB / Redis -> Response back to React UI

If you want, I can also turn this into a visual system diagram or a step-by-step README section for deployment and API endpoints.