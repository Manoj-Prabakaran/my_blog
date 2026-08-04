# MyBlog

A full-stack blog application with a React + Vite frontend and an Express + MongoDB backend. Users can register, log in, create posts with images, filter posts by category, and view post details with comments.

## Project structure

- `backend/` — Express API server, MongoDB models, authentication, post and comment routes
- `frontend/` — React app built with Vite, Tailwind-style utility classes, pages for home, login, register, profile, create/edit post, and post details

## Features

- User authentication with JWT cookies
- Register, login, logout
- Create, edit, delete posts
- Upload post images via multer
- View all posts and filter by category
- View post details and comments
- User profile and my blogs management

## Prerequisites

- Node.js 18+ (or compatible)
- MongoDB database

## Backend setup

1. Open a terminal in `backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` with:
   ```env
   PORT=8000
   MONGODB_URL=<your-mongodb-connection-string>
   SECRET=<your-jwt-secret>
   ```
4. Start the backend:
   ```bash
   npm start
   ```

## Frontend setup

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend dev server:
   ```bash
   npm run dev
   ```
4. The frontend uses Vite proxy at `/api` to forward requests to `http://localhost:8000`.

## Running the app

- Start the backend first
- Then start the frontend
- Open the frontend URL shown by Vite (typically `http://localhost:5173`)

## Backend API endpoints

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — authenticate and set JWT cookie
- `GET /api/auth/logout` — clear auth cookie
- `GET /api/auth/refetch` — get current authenticated user
- `GET /api/posts` — list posts
- `POST /api/posts/create` — create a post
- `GET /api/posts/:id` — get post details
- `PUT /api/posts/:id` — update a post
- `DELETE /api/posts/:id` — delete a post
- `GET /api/comments/post/:postId` — list comments for a post
- `POST /api/comments/create` — add a comment

## Notes

- The backend serves uploaded images from `backend/images`
- The frontend uses `frontend/src/url.js` to set the image base URL
- Auth depends on cookies, so the backend must run with CORS credentials enabled and the frontend must use `withCredentials`

## Troubleshooting

- If authentication fails, confirm the backend is running on `http://localhost:8000`
- Ensure the `.env` values are correct and MongoDB is reachable
- Restart both frontend and backend after config changes

## Optional improvements

- Add validation messages for user input
- Add pagination for the home posts
- Improve responsive styling for mobile screens
- Secure production cookie settings and HTTPS support
