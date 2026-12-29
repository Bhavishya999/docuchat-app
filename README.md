# DocuChat — Frontend

A professional, dark-themed Single Page Application for uploading documents and chatting with them using AI. Every answer is grounded in the uploaded content with clickable source citations.

**Live:** https://docuchat-app-nine.vercel.app  
**Backend:** [docuchat-api](https://github.com/Bhavishya999/docuchat-api) at https://docuchat-node-api.onrender.com

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [React 19](https://react.dev) |
| Build | [Vite 8](https://vitejs.dev) |
| Language | TypeScript (strict mode) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + CSS custom properties |
| Routing | [TanStack Router v1](https://tanstack.com/router) — URL-driven state |
| Server State | [TanStack Query v5](https://tanstack.com/query) — no raw fetch in components |
| Table | [TanStack Table v8](https://tanstack.com/table) |
| HTTP | Axios |
| Icons | [Lucide React](https://lucide.dev) |
| Markdown | [react-markdown](https://github.com/remarkjs/react-markdown) |

## Features

- Splash screen with animated logo on first load
- Sign-in with your Central Chat email and password
- Drag-and-drop or click-to-upload (PDF / TXT, max 10 MB)
- Animated upload spinner and styled success / error alerts
- Document library with **list** and **grid** view toggle (URL-persisted)
- Rich document rows: file icon, size, relative date, chunk count, status badge
- Shimmer skeleton loading states throughout
- Chat interface with markdown-rendered AI responses
- Copy button on every AI message
- Collapsible source citation cards per answer
- Suggested prompt hints on empty chat state
- Paginated document list (page + limit in URL)
- Full TanStack Query state surface: loading, fetching, error, empty, success
- Accessible: keyboard navigation, ARIA labels, focus rings

## Project Structure

```
src/
├── main.tsx                    # Entry — QueryClient + RouterProvider
├── router.ts                   # TanStack Router tree with auth guards
├── index.css                   # CSS custom properties, shimmer, fadeIn
├── types/index.ts              # Shared TypeScript types
├── services/
│   └── api.ts                  # Axios client + typed API methods
├── hooks/
│   ├── useDocuments.ts         # Paginated document list query
│   ├── useDeleteDocument.ts    # Delete mutation with query invalidation
│   ├── useUpload.ts            # Upload mutation with file picker + drop
│   ├── useDocumentParams.ts    # URL search param helpers (page, limit, view)
│   └── useChat.ts              # In-memory chat state + ask mutation
├── components/
│   ├── Layout.tsx              # Top nav with brand, nav links, sign-out
│   ├── UploadZone.tsx          # Drag-and-drop upload zone
│   ├── DocumentList.tsx        # Table + grid view with pagination
│   ├── ChatInterface.tsx       # Chat panel, message list, input bar
│   └── MessageBubble.tsx       # Markdown bubble with copy + source cards
└── pages/
    ├── LoginPage.tsx           # Login form with illustration panel
    ├── DocumentsPage.tsx       # Upload zone + document library
    └── ChatPage.tsx            # Chat interface wired to hooks
```

## Getting Started

### Prerequisites

- Node.js 20+
- DocuChat backend running locally or deployed

### Installation

```bash
git clone https://github.com/Bhavishya999/docuchat-app.git
cd docuchat-app
npm install
```

### Environment Variables

Create `.env` in the project root:

```env
VITE_API_URL=http://localhost:5000
```

### Development

```bash
npm run dev
```

App runs at `http://localhost:5173`.  
Sign in with your Central Chat account.

### Production Build

```bash
npm run build
npm run preview
```

## URL State

| Param | Page | Values |
|-------|------|--------|
| `page` | Documents | integer ≥ 1 |
| `limit` | Documents | 5, 10, 25, 50 |
| `view_type` | Documents | `list` \| `grid` |

## Deployment (Vercel)

Import the repository, set `VITE_API_URL` to the backend address, and deploy. The backend's `FRONTEND_URL`
must be this app's address.

## License

MIT
