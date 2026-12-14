# DATAWIZ Club Website

Official website of DATAWIZ, the Data Science & Analytics Club of NMIT.

## Version 1

A responsive, data-driven static website built using React, Vite, Tailwind CSS and React Router.

## Local Setup

1. Clone the repository.
2. Navigate to the frontend directory: `cd frontend`
3. Install dependencies: `npm ci`
4. Start the development server: `npm run dev`

To verify the production build, run `npm run build`.

## Module Distribution

| Module | Assigned folders |
|---|---|
| Home & About | pages/Home, pages/About |
| Events & Activities | pages/Events |
| Our Team | pages/Team |
| Gallery | pages/Gallery |
| Seniors & Contact | pages/Seniors, pages/Contact |

All page folders are located inside `frontend/src/`.

## Design Guidelines

- Follow the common black, electric purple and royal blue colour palette defined in `src/index.css`.
- Use Tailwind CSS as the primary styling approach.
- Use individual CSS files for custom styling and animations when required.
- Avoid global selectors in page-specific CSS.
- Maintain responsive layouts and consistent typography.
- Keep animations professional and lightweight.

## Development Guidelines

- Work only on your assigned module.
- Store structured content in `src/data/`.
- Store approved photographs and posters in the respective folders inside `public/images/`.
- Reuse existing theme colours and shared components.
- Do not modify shared navigation, global styling or project configuration without discussion.
- Discuss additional dependencies before installing them.
- AI-assisted development is allowed, but generated code must be understood and tested.
- Keep code readable and maintainable.

## GitHub Collaboration

- Create a feature branch from the latest main branch.
- Complete and test your assigned module.
- Commit and push your changes.
- Raise a pull request for review.
- Do not push directly to main.

## Version 1 Scope

Home, About Us, Events, Team, Gallery, Connect with Seniors and Contact Us.

Backend services, recruitment, authentication and admin functionality are reserved for later versions.