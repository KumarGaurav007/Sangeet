# 🎵 Sangeet

**A Modern, Full-Stack Music Streaming Platform**

Sangeet is a feature-rich music streaming application built with cutting-edge web technologies. It offers seamless audio playback, real-time social features, album management, and an admin dashboard — all wrapped in a sleek, responsive UI inspired by modern music streaming giants.

![Sangeet Screenshot](./frontend/public/image.png)

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22.12.0-339933?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.2.1-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.1.0-47A248?logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-06B6D4?logo=tailwind-css)](https://tailwindcss.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8.3-010101?logo=socket.io)](https://socket.io/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel)](https://vercel.com/)

---

## ✨ Features

### 🎧 Core Music Experience
- **High-Quality Audio Playback** - Stream MP3 files with smooth playback controls
- **Smart Playlist System** - Auto-generated playlists (Featured, Made For You, Trending)
- **Album-Based Organization** - Browse music by albums with rich metadata
- **Queue Management** - Add songs to queue, next/previous navigation
- **Real-time Progress** - Live playback progress with seek functionality

### 👥 Social & Real-Time Features
- **Live Chat** - Real-time messaging between users powered by Socket.IO
- **Friends Activity** - See what your friends are currently listening to
- **Activity Tracking** - Dynamic user presence (Listening, Idle, Offline)
- **Instant Notifications** - Real-time message delivery and online status updates

### 🔐 Authentication & Authorization
- **Clerk Integration** - Enterprise-grade authentication with Google OAuth
- **Role-Based Access** - Separate admin and user roles
- **Session Management** - Secure, persistent login sessions
- **Protected Routes** - Route guards for authenticated/authorized access

### 🎛️ Admin Dashboard
- **Statistics Overview** - Track total songs, albums, and users
- **Content Management** - Full CRUD operations for songs and albums
  - Upload new songs with metadata (title, artist, duration, album association)
  - Create and manage albums with cover images
- **User Management** - View and manage user data
- **Data Validation** - Robust form validation and error handling

### 📱 User Interface
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Resizable Layout** - Draggable panels for personalized workspace
- **Dark Theme** - Modern dark UI with gradient accents
- **Skeleton Loading** - Smooth loading states with skeleton screens
- **Toast Notifications** - User-friendly feedback system
- **Search Ready** - Full-text search across songs and albums

### ☁️ Media & Storage
- **Cloudinary Integration** - Cloud-based image and audio storage
  - CDN delivery for fast global access
  - Automatic image optimization
  - Secure file uploads (10MB limit)
- **Local Temp Files** - Secure temporary file handling during uploads

### 🚀 Developer Experience
- **TypeScript** - Full end-to-end type safety
- **Modular Architecture** - Clean separation of concerns
- **Environment-based Config** - 12-factor app configuration
- **Hot Reloading** - Nodemon for backend, Vite HMR for frontend
- **Production Build** - Optimized static assets with Vite
- **Error Handling** - Centralized error middleware with proper logging

---

## 🏗️ Architecture

```
Sangeet/
├── backend/                        # Express.js API Server
│   ├── src/
│   │   ├── controllers/            # Request handlers
│   │   ├── middleware/             # Authentication & CORS
│   │   ├── models/                 # MongoDB Mongoose schemas
│   │   ├── routes/                 # API route definitions
│   │   ├── lib/
│   │   │   ├── db.js               # MongoDB connection
│   │   │   ├── socket.js           # Socket.IO configuration
│   │   │   └── cloudinary.js       # Cloud storage setup
│   │   └── index.js                # Server entry point
│   ├── package.json
│   └── .env
│
├── frontend/                       # React + TypeScript SPA
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   │   ├── ui/                 # Shadcn/ui components
│   │   │   ├── skeletons/          # Loading skeletons
│   │   │   └── ...
│   │   ├── layout/                 # Layout components
│   │   │   ├── components/         # Sidebar, Player, etc.
│   │   │   └── MainLayout.tsx
│   │   ├── pages/                  # Route-based pages
│   │   │   ├── home/
│   │   │   ├── album/
│   │   │   ├── chat/
│   │   │   ├── admin/
│   │   │   └── ...
│   │   ├── stores/                 # Zustand state management
│   │   ├── lib/                    # Utilities & axios config
│   │   └── main.tsx                # React entry point
│   ├── public/                     # Static assets
│   └── package.json
│
├── .gitignore
├── vercel.json                     # Vercel deployment config
└── README.md
```

### Frontend-Backend Communication

```
┌─────────────┐     HTTP/REST API     ┌─────────────┐
│   React     │ ◄───────────────────► │  Express    │
│   Frontend  │                       │   Backend   │
│   (Vite)    │                       │   (Node)    │
└─────────────┘                      └─────────────┘
        │                                    │
        │ Socket.IO Client                   │ Socket.IO Server
        │                                    │
        ▼                                    ▼
┌─────────────────────────────────────────────────────┐
│              Real-time Features                     │
│  • Chat & Messaging                                │
│  • Activity Tracking                               │
│  • Live Notifications                              │
└─────────────────────────────────────────────────────┘
        │                                    │
        └──────────────────┬─────────────────┘
                           │
                    ┌──────▼──────┐
                    │   MongoDB   │
                    │   Atlas     │
                    └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  Cloudinary │
                    │  (Media)    │
                    └─────────────┘
```

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 22.12.0 | Runtime environment |
| **Express** | 5.2.1 | Web framework |
| **MongoDB** | 7.1.0 | Database |
| **Mongoose** | 9.1.6 | ODM for MongoDB |
| **Socket.IO** | 4.8.3 | Real-time bidirectional communication |
| **Clerk** | 1.7.73 | Authentication & user management |
| **Cloudinary** | 2.9.0 | Cloud media storage & optimization |
| **Express File Upload** | 1.5.2 | File upload handling |
| **Node Cron** | 4.2.1 | Scheduled tasks (temp file cleanup) |
| **CORS** | 2.8.5 | Cross-origin resource sharing |
| **Dotenv** | 17.2.3 | Environment variables |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.0.0 | UI library |
| **TypeScript** | 5.7.2 | Type safety |
| **Vite** | 6.2.0 | Build tool & dev server |
| **Tailwind CSS** | 4.1.18 | Utility-first CSS |
| **Shadcn/UI** | Latest | Accessible component library |
| **Radix UI** | 1.4.3 | Unstyled accessible primitives |
| **Zustand** | 5.0.10 | State management |
| **React Router DOM** | 7.12.0 | Client-side routing |
| **Axios** | 1.13.2 | HTTP client |
| **Socket.IO Client** | 4.8.3 | Real-time communication |
| **Lucide React** | 0.562.0 | Icon library |
| **React Hot Toast** | 2.6.0 | Toast notifications |
| **React Resizable Panels** | 2.1.7 | Resizable layout |
| **Clerk React** | 5.59.3 | Authentication UI |

---

## 📦 Database Schema

### User Model
```javascript
{
  fullName: String,      // User's display name
  imageUrl: String,      // Profile picture URL (Cloudinary)
  clerkId: String,       // Unique Clerk user ID
  timestamps: true       // createdAt, updatedAt
}
```

### Song Model
```javascript
{
  title: String,         // Song title
  artist: String,        // Artist name
  imageUrl: String,      // Album art (Cloudinary)
  audioUrl: String,      // Audio file URL (Cloudinary)
  duration: Number,      // Duration in seconds
  albumId: ObjectId,     // Reference to Album (optional)
  timestamps: true,
  indexes: [title, artist] // Text search indexes
}
```

### Album Model
```javascript
{
  title: String,         // Album title
  artist: String,        // Artist name
  imageUrl: String,      // Album cover (Cloudinary)
  releaseYear: Number,   // Year of release
  songs: [ObjectId],     // Array of Song references
  timestamps: true,
  indexes: [title, artist] // Text search indexes
}
```

### Message Model (Chat)
```javascript
{
  senderId: String,      // User who sent the message
  receiverId: String,    // Recipient user ID
  content: String,       // Message text
  timestamps: true
}
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/get-user` | Get or create user from Clerk token |

### Songs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/songs/` | Fetch all songs (newest first) |
| GET | `/api/songs/featured` | Get 6 random featured songs |
| GET | `/api/songs/made-for-you` | Get 4 personalized songs |
| GET | `/api/songs/trending` | Get 4 trending songs |
| POST | `/api/songs/` | Upload new song (admin only) |

### Albums
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/albums/` | Fetch all albums |
| GET | `/api/albums/:albumId` | Get album with populated songs |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/` | Fetch all users |
| GET | `/api/users/:userId` | Get user by ID |
| POST | `/api/users/follow` | Follow a user |
| POST | `/api/users/unfollow` | Unfollow a user |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Get system statistics |
| DELETE | `/api/admin/songs/:songId` | Delete a song |
| DELETE | `/api/admin/albums/:albumId` | Delete an album |

### Search
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/search?query=:query` | Full-text search songs & albums |

---

## 🚦 Getting Started

### Prerequisites

- **Node.js** 22.12.0 or higher ([nvm](https://github.com/nvm-sh/nvm) recommended)
- **MongoDB** Atlas account (cloud) or local instance
- **Cloudinary** account for media storage
- **Clerk** account for authentication
- **Git** for version control

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sangeet.git
   cd sangeet
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   cd ..
   ```

3. **Configure environment variables**

   **Backend (`.env`)**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/sangeet
   ADMIN_EMAIL=admin@example.com
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173

   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret

   CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```

   **Frontend (`frontend/.env`)**
   ```env
   VITE_API_URL=http://localhost:5000
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
   ```

4. **Start development servers**

   **Terminal 1 - Backend**
   ```bash
   cd backend
   npm run dev
   # Server starts on http://localhost:5000
   ```

   **Terminal 2 - Frontend**
   ```bash
   cd frontend
   npm run dev
   # App starts on http://localhost:5173
   ```

6. **Open your browser** and navigate to `http://localhost:5173`

---

## 🎮 User Guide

### Getting Started as a User
1. **Sign Up / Sign In** - Click the "Sign In" button and use Google OAuth
2. **Browse Music** - Explore the homepage with Featured, Made For You, and Trending sections
3. **Play Music** - Click any song card to start playback
4. **Queue Management** - Songs auto-queue; use player controls to manage playback
5. **View Albums** - Click album cards to see all songs in that album
6. **Connect with Friends** - View friends' activity in the right sidebar
7. **Chat** - Navigate to `/chat` to message other users in real-time

### Admin Features
1. **Access Admin Panel** - Navigate to `/admin` (admin email must match `ADMIN_EMAIL` in backend .env)
2. **View Statistics** - See counts of songs, albums, and users at a glance
3. **Manage Songs** - Delete songs from the Songs tab
4. **Manage Albums** - Delete albums from the Albums tab
5. **Content Management** - Upload new content via API (to be implemented)


---

## 📁 Project Structure Deep Dive

### Backend Structure

```
backend/
├── src/
│   ├── controllers/                # Request handlers (business logic)
│   │   ├── admin.controller.js
│   │   ├── album.controller.js
│   │   ├── auth.controller.js
│   │   ├── search.controller.js
│   │   ├── song.controller.js
│   │   ├── stats.controller.js
│   │   └── user.controller.js
│   │
│   ├── middleware/                 # Express middleware
│   │   └── auth.middleware.js      # Clerk authentication
│   │
│   ├── models/                     # MongoDB Mongoose schemas
│   │   ├── album.model.js
│   │   ├── message.model.js
│   │   ├── song.model.js
│   │   └── user.model.js
│   │
│   ├── routes/                     # API route definitions
│   │   ├── admin.route.js
│   │   ├── album.route.js
│   │   ├── auth.route.js
│   │   ├── search.route.js
│   │   ├── song.route.js
│   │   ├── stat.route.js
│   │   └── user.route.js
│   │
│   ├── lib/                        # Utility libraries
│   │   ├── cloudinary.js           # Cloudinary configuration
│   │   ├── db.js                   # MongoDB connection helper
│   │   └── socket.js               # Socket.IO server setup
│   │
│   └── index.js                    # 🚀 Application entry point
│
├── tmp/                            # Temporary upload files (gitignored)
├── .env                            # Environment variables (gitignored)
├── .env.sample                     # Example environment file
├── package.json
└── README.md
```

### Frontend Structure

```
frontend/
├── public/                         # Static assets (served as-is)
│   ├── albums/                     # Album cover images
│   ├── cover-images/               # Song cover images
│   ├── songs/                      # Audio files
│   ├── google.png                  # Google sign-in button
│   ├── sangeet.png                 # App logo
│   └── screenshot-for-readme.png
│
├── src/
│   ├── components/
│   │   ├── ui/                     # Shadcn/ui components
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── resizable.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── select.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── table.tsx
│   │   │   └── tabs.tsx
│   │   │
│   │   ├── skeletons/              # Loading skeleton components
│   │   │   ├── FeatureGridSkeleton.tsx
│   │   │   ├── PlaylistSkeleton.tsx
│   │   │   ├── SectionGridSkeleton.tsx
│   │   │   └── UsersListSkeleton.tsx
│   │   │
│   │   ├── Topbar.tsx              # Top navigation bar
│   │   └── SignInOAuthButton.tsx
│   │
│   ├── layout/
│   │   ├── MainLayout.tsx          # Main app layout (resizable panels)
│   │   ├── components/
│   │   │   ├── LeftSidebar.tsx
│   │   │   ├── AudioPlayer.tsx
│   │   │   ├── FriendsActivity.tsx
│   │   │   ├── PlayBackControls.tsx
│   │   │   └── Header.tsx (admin)
│   │   └── pages/                  # Nested layout pages
│   │
│   ├── pages/
│   │   ├── home/
│   │   │   ├── HomePage.tsx
│   │   │   └── components/
│   │   │       ├── FeaturedSection.tsx
│   │   │       └── SectionGrid.tsx
│   │   │
│   │   ├── album/
│   │   │   └── AlbumPage.tsx
│   │   │
│   │   ├── chat/
│   │   │   └── ChatPage.tsx
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminPage.tsx
│   │   │   ├── components/
│   │   │   │   ├── Dashboardstats.tsx
│   │   │   │   ├── SongsTabContent.tsx
│   │   │   │   └── AlbumsTabContent.tsx
│   │   │   └── ...
│   │   │
│   │   ├── auth-callback/
│   │   │   └── AuthCallbackPage.tsx
│   │   │
│   │   └── 404/
│   │       └── NotFoundPage.tsx
│   │
│   ├── stores/                     # Zustand state stores
│   │   ├── useAuthStore.ts         # Authentication state
│   │   ├── useChatStore.ts         # Chat state & actions
│   │   ├── useMusicStore.ts        # Songs, albums, stats
│   │   └── usePlayerStore.ts       # Audio player state
│   │
│   ├── lib/
│   │   └── utils.ts                # Utility functions (cn helper)
│   │
│   ├── main.tsx                    # React app entry point
│   ├── App.tsx                     # Router configuration
│   ├── index.css                   # Global styles + Tailwind
│   └── vite-env.d.ts
│
├── .env                            # Environment variables (gitignored)
├── components.json                 # Shadcn/ui config
├── eslint.config.js                # ESLint configuration
├── index.html                      # HTML template
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite configuration
├── package.json
└── README.md
```

---

## 🔌 Socket.IO Events

### Server-Side Events (`backend/src/lib/socket.js`)

| Event | Payload | Description |
|-------|---------|-------------|
| `user_connected` | `{ userId: string }` | User connects to socket |
| `users_online` | `Array<string>` | Emits list of online user IDs |
| `activities` | `Array<[userId, activity]>` | Emits user activity map |
| `update_activity` | `{ userId, activity }` | Update user's activity status |
| `activity_updated` | `{ userId, activity }` | Broadcast activity change |
| `send_message` | `{ senderId, receiverId, content }` | Send chat message |
| `receive_message` | `Message` | Receive message (to receiver) |
| `message_sent` | `Message` | Confirm message sent (to sender) |
| `message_error` | `string` | Error during message send |
| `user_disconnected` | `userId` | User disconnected |
| `disconnect` | - | Socket disconnect cleanup |


---

## 🎨 UI/UX Design System

### Color Palette
- **Background**: Black (`#000000`) → Zinc-900 gradient
- **Surface**: Zinc-800 / Zinc-900
- **Primary**: White text on dark backgrounds
- **Accent**: Gradient overlays (purple/blue tones)

### Typography
- **Font**: System font stack (Inter on macOS, Segoe UI on Windows)
- **Headings**: Bold, responsive sizes (text-2xl → text-3xl)
- **Body**: Regular weight, high contrast for readability

### Components
- **Shadcn/UI** - Radix UI primitives with Tailwind styling
- **Custom Components** - Skeleton loaders, resizable panels
- **Icons** - Lucide React (consistent iconography)

### Layout Patterns
- **Responsive Grid** - CSS Grid & Flexbox for adaptive layouts
- **Resizable Panels** - Drag handles for sidebar customization
- **Sticky Headers** - Persistent navigation and playback controls
- **Scroll Areas** - Custom scroll containers with scrollbar hiding

---

## 📦 Deployment

### Vercel (Recommended)

This project is configured for **Vercel** deployment with zero-config:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Create new project from GitHub repo
   - Add environment variables (see `.env.sample`)
   - Deploy

3. **Environment Variables on Vercel**
   - Set all variables from `backend/.env.sample`
   - `CLIENT_URL` should be your deployed frontend URL
   - `NODE_ENV=production`

4. **Build Settings** (auto-detected)
   - **Root Directory**: `/` (monorepo root)
   - **Build Command**: `npm run build` (frontend)
   - **Output Directory**: `frontend/dist`
   - **Dev Command**: `npm run dev` (backend)

### Manual Deployment

**Backend (Any VPS/Cloud Provider)**
```bash
cd backend
npm ci --only=production
NODE_ENV=production npm start
```

**Frontend (Static Hosting)**
```bash
cd frontend
npm run build
# Deploy `dist/` folder to Netlify, Vercel, GitHub Pages, etc.
```

---

## 🔒 Environment Variables Reference

### Backend (`backend/.env`)
| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | Server port (default: 5000) |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `CLERK_PUBLISHABLE_KEY` | Yes | Clerk public key |
| `CLERK_SECRET_KEY` | Yes | Clerk secret key |
| `CLIENT_URL` | Yes | Frontend URL (CORS origin) |
| `ADMIN_EMAIL` | Yes | Email for admin access |
| `NODE_ENV` | No | `development` or `production` |

### Frontend (`frontend/.env`)
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API URL |
| `VITE_CLERK_PUBLISHABLE_KEY` | Yes | Clerk public key |

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** - Follow our coding standards:
   - Use TypeScript for type safety
   - Follow existing patterns in components/stores
   - Add proper error handling
   - Write clear commit messages
4. **Add tests** (if applicable)
5. **Run the app** - Ensure everything works
6. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add amazing feature"
   ```
7. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
8. **Open a Pull Request** - Describe your changes and link any issues

### Areas for Contribution
- **Mobile Optimization** - Enhance responsive experience
- **Search Enhancements** - Fuzzy search, filters, sorting
- **Playlist System** - User-created playlists
- **Lyrics Display** - Fetch and display synchronized lyrics
- **Equalizer** - Audio equalizer controls
- **Social Features** - Follow/unfollow, shared playlists
- **Testing** - Unit, integration, and E2E tests
- **Documentation** - Improve inline docs and guides

---

## 📜 License

ISC © 2025

---

## 🙏 Acknowledgments

- **Clerk** - For seamless authentication
- **Cloudinary** - For reliable media storage
- **Socket.IO** - For real-time communication
- **Shadcn/UI** - For beautiful, accessible components
- **Tailwind CSS** - For utility-first styling
- **Vercel** - For effortless deployment
- **MongoDB** - For flexible document storage
- **The open-source community** - For countless inspiring projects

---

## 📞 Contact & Support

**Gaurav Kumar** <br>
🎓 B.Tech in Computer Science & Engineering<br>
💡 Learning React through practical implementation & consistency<br>
💡 Passionate about Artificial Intelligence, Software Development, and Full Stack Projects<br>
📧 LinkedIn: [Gaurav Kumar](https://www.linkedin.com/in/gaurav-kumar-25-oct?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BW7%2FB5onwS4yNaZXl9gxzoA%3D%3D)<br>
GitHub: [KumarGaurav007](https://github.com/KumarGaurav007)

---

**Made with ❤️ and lots of ☕ by the Sangeet Team**

*Last updated: March 2025*
