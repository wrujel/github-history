<div align='center'>

[![demo][demo]][demo-link]
[![status][status]][status-link]
[![deploy][deploy]](/)
[![test][tests]][tests-link]

</div>

<div align='center'>
  <a href='/'>
    <img
      src='screenshot.webp'
      alt='GitHub History app with a Github History, visualized hero, username, repository and branch selectors, and a timeline of commit cards with SHA badges.'
      width='100%'
    />
  </a>
</div>

<div align='center'>
  <h1>Github History App with Next.js and NestJS</h1>
</div>

<div align='center'>

[![Next.js][nextjs]][nextjs-link]
[![TypeScript][typescript]][typescript-link]
[![Tailwind CSS][tailwindcss]][tailwindcss-link]
[![React][react]][react-link]
[![Framer Motion][framer-motion]][framer-motion-link]
[![NestJS][nestjs]][nestjs-link]
[![Swagger][swagger]][swagger-link]
[![Axios][axios]][axios-link]
[![Vitest][vitest]][vitest-link]
[![Date-fns][date-fns]][date-fns-link]
[![React Hot Toast][react-hot-toast]][react-hot-toast-link]
[![Vercel][vercel]][vercel-link]

</div>

<div align='center'>
  A web app for browsing the commit history of any GitHub user's repositories. Search users with debounced input, pick a repository and branch, and read commits with author, message and relative timestamps on a scroll-linked, motion-driven timeline. A Next.js frontend pairs with a NestJS backend that proxies the GitHub API and documents every route with Swagger.

[Demo][demo-link] · [Report issue](/issues) · [Suggest something](/issues)

</div>

## Table of Contents

- [Table of Contents](#table-of-contents)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running locally](#running-locally)
  - [Build](#build)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Demo](#demo)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)

## Features

- [x] Browse repositories for any GitHub user
- [x] View branches for a selected repository
- [x] View commit history with author, message, and relative date
- [x] Search GitHub users with debounced input, or at once with Enter or the search button
- [x] Repository and branch dropdowns with their own search field and full keyboard control
- [x] Filters that stay in view on wide screens while you read the commits
- [x] Dual fetch mode: client-side (GitHub API) or server-side (NestJS backend)
- [x] Clear message, with the time to try again, when GitHub's request limit is reached
- [x] Results kept in the tab for five minutes, so a reload spends no requests
- [x] Swagger API documentation at `/api/docs`
- [x] Motion-driven UI — masked line reveals, staggered card entrances and animated dropdowns
- [x] Scroll-linked progress indicator on the commit list
- [x] Single `pnpm dev` at the root boots the API and the client together
- [x] Responsive design with Tailwind CSS
- [x] Toast notifications for errors and status updates
- [x] Relative time display with date-fns
- [x] Type-safe codebase with TypeScript
- [x] Unit and e2e tests for the API with Vitest

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [NestJS](https://nestjs.com/)
- [Axios](https://axios-http.com/)
- [Swagger](https://swagger.io/)
- [Vitest](https://vitest.dev/)
- [date-fns](https://date-fns.org/)
- [react-hot-toast](https://react-hot-toast.com/)
- [just-debounce-it](https://www.npmjs.com/package/just-debounce-it)
- [concurrently](https://www.npmjs.com/package/concurrently)
- [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- Node.js 24
- pnpm 11

### Installation

```bash
git clone https://github.com/wrujel/github-history.git
cd github-history
pnpm install
```

Install dependencies for the backend and the frontend:

```bash
pnpm --dir backend install
pnpm --dir frontend install
```

### Running locally

From the repository root, start the backend and the frontend together:

```bash
pnpm dev
```

Or run them separately:

```bash
pnpm dev:backend
pnpm dev:frontend
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
The backend API runs on [http://localhost:8080](http://localhost:8080).

### Build

Frontend:

```bash
pnpm --dir frontend build
```

Backend:

```bash
pnpm --dir backend build
```

| Command                       | Action                                     |
| :---------------------------- | :----------------------------------------- |
| `pnpm dev`                    | Runs backend and frontend concurrently     |
| `pnpm dev:backend`            | Starts only the NestJS API in watch mode   |
| `pnpm dev:frontend`           | Starts only the Next.js dev server         |
| `pnpm --dir backend test`     | Runs the backend unit tests                |
| `pnpm --dir backend test:e2e` | Runs the backend e2e suite                 |
| `pnpm --dir backend test:cov` | Runs the unit tests with a coverage report |
| `pnpm --dir frontend lint`    | Lints the frontend                         |

## Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file.

| Variable                 | Description                                                                                       | Required |
| :----------------------- | :------------------------------------------------------------------------------------------------ | :------: |
| `PORT`                   | Backend server port (default: 8080)                                                               |    No    |
| `NEXT_PUBLIC_SERVER_URL` | URL of the NestJS backend server (default: `http://localhost:8080`)                               |    No    |
| `NEXT_PUBLIC_FETCH_MODE` | Fetch mode: `client` to call GitHub API directly, `server` to use the backend (default: `client`) |    No    |

## Project Structure

```
/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── api.models.ts
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   ├── test/
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── frontend/
│   ├── components/
│   │   ├── inputs/
│   │   │   ├── Dropdown.tsx
│   │   │   └── Input.tsx
│   │   ├── Commit.tsx
│   │   ├── Loader.tsx
│   │   └── SearchButton.tsx
│   ├── hooks/
│   ├── pages/
│   │   ├── _app.tsx
│   │   └── index.tsx
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── next.config.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
├── images/
├── package.json
└── LICENSE
```

## Demo

You can check out the demo:

[![Demo][demo]][demo-link]

## API Reference

The backend exposes a REST API with Swagger documentation available at `/api/docs`.

| Method | Endpoint        | Description                                   | Auth Required |
| :----- | :-------------- | :-------------------------------------------- | :-----------: |
| `GET`  | `/`             | Server status and version info                |      No       |
| `POST` | `/api/user`     | Get GitHub user profile data                  |      No       |
| `POST` | `/api/repos`    | Get repositories for a GitHub user            |      No       |
| `POST` | `/api/branches` | Get branches for a repository                 |      No       |
| `POST` | `/api/commits`  | Get commits for a branch                      |      No       |
| `POST` | `/api/data`     | Get all data (user, repos, branches, commits) |      No       |

## Contributing

Contributions are welcome! If you have suggestions or find bugs, please open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the [MIT License](LICENSE).

---

<!-- Badges -->

[nextjs]: https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js
[typescript]: https://img.shields.io/badge/Typescript-007ACC?style=for-the-badge&logo=typescript&logoColor=white&color=blue
[tailwindcss]: https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[react]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[framer-motion]: https://img.shields.io/badge/Framer%20Motion-2A2A2A?style=for-the-badge&logo=npm&logoColor=white
[nestjs]: https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white
[swagger]: https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black
[axios]: https://img.shields.io/badge/Axios-671ddf?style=for-the-badge&logo=axios&logoColor=white
[vitest]: https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white
[date-fns]: https://img.shields.io/badge/Date--fns-F7841B?style=for-the-badge&logo=date-fns&logoColor=white
[react-hot-toast]: https://img.shields.io/badge/React--Hot--Toast-2A2A2A?style=for-the-badge&logo=npm&logoColor=white
[vercel]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white

<!-- Badge links -->

[nextjs-link]: https://nextjs.org/
[typescript-link]: https://www.typescriptlang.org/
[tailwindcss-link]: https://tailwindcss.com/
[react-link]: https://react.dev/
[framer-motion-link]: https://motion.dev/
[nestjs-link]: https://nestjs.com/
[swagger-link]: https://swagger.io/
[axios-link]: https://axios-http.com/
[vitest-link]: https://vitest.dev/
[date-fns-link]: https://date-fns.org/
[react-hot-toast-link]: https://react-hot-toast.com/
[vercel-link]: https://vercel.com/

<!-- Status/Demo badges -->

[demo]: https://img.shields.io/badge/🚀%20Live%20Demo-000000?style=for-the-badge&&logoColor=white&color=0a6bdb
[status-link]: https://github.com/wrujel/monitor-repos
[tests-link]: https://github.com/wrujel/monitor-tests
[demo-link]: https://github-history.vercel.app/
[status]: https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwrujel%2Fmonitor-repos%2Fmain%2Fdata%2Fgithub-history.json
[deploy]: https://img.shields.io/github/deployments/wrujel/github-history/production?style=for-the-badge&label=Deploy
[tests]: https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwrujel%2Fmonitor-tests%2Fmain%2Fdata%2Fgithub-history.json
