# Swede Photo Navigator

A premium photo management application for kitchen design projects, built with Next.js, SQLite, and the Swede Design System.

## Features
- **Visual Gallery**: Masonry grid layout for browsing project photos.
- **Search & Filter**: Find photos by tag, material, designer, or location.
- **Auto-Tagging**: AI-simulated tagging upon upload.
- **Local Storage**: Photos are stored locally for privacy and simplicity.

## Prerequisites
- Node.js 18+  
- npm or yarn

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
This project uses SQLite. You need to initialize the local database file (`dev.db`).

```bash
# Push the schema to the database
npx prisma db push

# (Optional) Open Prisma Studio to inspect data
npx prisma studio
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure
- `/src/app`: Next.js App Router pages and API routes.
- `/src/components`: Reusable UI components (Sidebar, ImageGrid, etc.).
- `/src/lib`: Utilities (Database client, AutoTagger).
- `/public/uploads`: Local storage implementation for uploaded photos.
- `/prisma`: Database schema and migrations.

## Docker Local Testing

To verify the containerized app works locally before deploying:

1.  **Build and Run**:
    ```bash
    docker-compose up --build
    ```
2.  Open [http://localhost:3000](http://localhost:3000).
3.  **Verify Persistence**:
    - Upload a photo.
    - Stop the container (`Ctrl+C`).
    - Start it again (`docker-compose up`).
    - The photo should still be there.

> **Note**: Ensure `prisma/dev.db` exists before running via Docker (`npx prisma db push`).
