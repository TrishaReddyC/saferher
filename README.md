# Safer Her

A full-stack web application with React frontend and Node.js backend.

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

### Backend

- Node.js
- Express
- CORS enabled
- Environment variables with dotenv

## Getting Started

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Available Scripts

### Backend

- `npm run dev` - Start the development server with auto-reload
- `npm start` - Start the production server

### Frontend

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint
- `GET /api/users` - Example users endpoint

## Adding shadcn/ui Components

To add new shadcn/ui components, you can manually create them in `frontend/src/components/ui/` or install the shadcn CLI:

```bash
npm install -g shadcn-ui
npx shadcn-ui@latest add [component-name]
```

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   └── index.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ui/
    │   │       └── button.tsx
    │   ├── lib/
    │   │   └── utils.ts
    │   ├── App.tsx
    │   └── main.tsx
    ├── components.json
    ├── tailwind.config.js
    └── package.json
```

## Environment Variables

### Backend (.env)

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## License

ISC
