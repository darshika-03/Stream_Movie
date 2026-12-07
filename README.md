# TMDB Collection Movie List

Complete React + Express implementation using the TMDB Collection Details API.

## API used

Official TMDB endpoint:

GET https://api.themoviedb.org/3/collection/{collection_id}?language=en-US

The backend requests the collection and the React frontend renders `response.parts` as the movie list.

## Setup

Requirements: Node.js 18+ and a TMDB API Read Access Token.

### 1. Install

From this folder:

```bash
npm install
npm run install-all
```

### 2. Add TMDB token

Create:

```text
server/.env
```

Add:

```env
TMDB_READ_ACCESS_TOKEN=YOUR_TMDB_READ_ACCESS_TOKEN
TMDB_COLLECTION_ID=10
PORT=5001
CLIENT_URL=http://localhost:5173
```

Collection ID 10 is used as the default example.

### 3. Run

```bash
npm run dev
```

Frontend:
http://localhost:5173

Backend:
http://localhost:5001

### 4. Test API

```bash
curl http://localhost:5001/api/health
curl http://localhost:5001/api/collection
```

Or choose a collection:

```bash
curl "http://localhost:5001/api/collection?id=10"
```

## Features

- TMDB Collection Details API
- React/Vite
- Express backend
- Bearer token authentication
- Movie list/grid
- Search
- Sort
- Movie details modal
- Loading/error states
- Responsive UI
- TMDB poster images
- Server-side API token

## RecyclerView requirement

React has no Android RecyclerView. The `MovieList` component provides the equivalent scrollable responsive movie list/grid and renders one `MovieCard` per movie.

## TMDB

This product uses the TMDB API but is not endorsed or certified by TMDB.
