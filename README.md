<div align="center">

# 🎙️ Podcast Manager REST API

**A TypeScript-powered REST API for managing and filtering podcast episodes**

[![Node.js](https://img.shields.io/badge/Node.js-v20+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6+-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)](#)

[Features](#-features) • [Tech Stack](#-technologies) • [Installation](#-installation) • [API Endpoints](#-api-endpoints) • [Architecture](#-architecture)

</div>

---

## 📖 Description

This project is a **REST API built with Node.js and TypeScript** developed during the DIO Node.js course as part of hands-on exercises. It demonstrates core backend concepts including:

- ✅ **REST API Design** - Proper HTTP methods and endpoint structure
- ✅ **Modularization** - Clean separation of controllers, services, and repositories
- ✅ **Separation of Concerns** - Each layer has a single responsibility
- ✅ **Clean Code Practices** - Well-organized code with meaningful names and structure
- ✅ **Type Safety** - Full TypeScript implementation

The API manages podcast episodes, allowing users to list all episodes or filter by podcast name. Data is persisted in a JSON file and accessed through a repository pattern.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 📋 **List Episodes** | Retrieve all podcast episodes from the database |
| 🔍 **Filter by Podcast** | Search episodes by specific podcast name |
| 📊 **Structured Data** | Episodes include metadata (podcast name, episode title, video ID, cover image, category) |
| ⚡ **Fast Response** | HTTP server with JSON responses |
| 🔐 **Type-Safe** | Full TypeScript type definitions and interfaces |

---

## 🛠 Technologies

### Backend
- **[Node.js](https://nodejs.org/)** - JavaScript runtime environment
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[HTTP Module](https://nodejs.org/api/http.html)** - Native Node.js HTTP server

### Libraries & Tools
- **[TSX](https://tsx.is/)** - TypeScript executor for Node.js
- **[TSUP](https://tsup.egoist.dev/)** - Bundle TypeScript files
- **[File System (fs)](https://nodejs.org/api/fs.html)** - Local JSON file storage

### Development Tools
- **[TypeScript Compiler](https://www.typescriptlang.org/docs/handbook/compiler-options.html)** - TypeScript compilation

---

## 📂 Project Structure

```
src/
├── controllers/
│   └── podcasts-controller.ts      # HTTP request handlers
├── services/
│   ├── list-episodes.ts             # List all episodes logic
│   └── filter-episodes.ts            # Filter episodes by podcast name
├── repositories/
│   ├── podcasts-repository.ts        # Data access layer
│   └── podcasts.json                 # JSON data storage
├── models/
│   └── Podcast-model.ts              # TypeScript interfaces
└── server.ts                         # HTTP server entry point

.env                                  # Environment variables (PORT)
tsconfig.json                         # TypeScript configuration
package.json                          # Project dependencies
```

### How It Fits Together

**Request Flow:**

```
HTTP Request
    ↓
server.ts (Routes request)
    ↓
podcasts-controller.ts (Handles HTTP layer)
    ↓
services/ (Business logic)
    ↓
podcasts-repository.ts (Data access)
    ↓
podcasts.json (Data storage)
```

1. **server.ts** receives HTTP requests and routes them based on method and URL
2. **podcasts-controller.ts** handles the HTTP layer, preparing responses
3. **services** contain business logic for listing and filtering
4. **podcasts-repository.ts** reads from the JSON file and returns filtered data
5. **Podcast-model.ts** ensures type safety across the application

---

## ⚙️ Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/MayconDMS/Podcast-manager-with-rest-api-and-nodejs-DIO.git
cd Podcast-manager-with-rest-api-and-nodejs-DIO
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create or update the `.env` file in the root directory:

```env
PORT=3333
```

---

## ▶ Running

### Development Mode (with auto-reload)
```bash
npm run start:watch
```

### Development Mode (single run)
```bash
npm run start:dev
```

### Production Build
```bash
npm run dist
npm run start:dist
```

The server will start on the port specified in your `.env` file (default: 3333).

```
Server running on port 3333
```

---

## 📡 API Endpoints

### 1. List All Episodes

**Endpoint:** `GET /api/list`

**Description:** Retrieve all podcast episodes

**Parameters:** None

**Request:**
```bash
curl http://localhost:3333/api/list
```

**Response:**
```json
[
  {
    "podcastName": "Cleo Abram",
    "episodeName": "NVIDIA CEO Jensen Huang's Vision for the Future",
    "videoID": "7ARBJQn6QkM",
    "cover": "https://i.ytimg.com/vi/7ARBJQn6QkM/hq720.jpg?sqp=...",
    "link": "https://www.youtube.com/watch?v=7ARBJQn6QkM",
    "category": ["technology", "Business"]
  },
  {
    "podcastName": "Jay Shetty Podcast",
    "episodeName": "BILL GATES REVEALS: \"I Was Wrong About Success…\"",
    "videoID": "pBRSZBtirAk",
    "cover": "https://i.ytimg.com/vi/pBRSZBtirAk/hq720.jpg?sqp=...",
    "link": "https://www.youtube.com/watch?v=pBRSZBtirAk",
    "category": ["technology", "Business"]
  }
]
```

**HTTP Status:** `200 OK`

---

### 2. Filter Episodes by Podcast

**Endpoint:** `GET /api/filter`

**Description:** Retrieve episodes filtered by podcast name

**Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `p` | string | Podcast name (query parameter) | `Cleo Abram` |

**Request:**
```bash
curl "http://localhost:3333/api/filter?p=Cleo%20Abram"
```

**Response:**
```json
[
  {
    "podcastName": "Cleo Abram",
    "episodeName": "NVIDIA CEO Jensen Huang's Vision for the Future",
    "videoID": "7ARBJQn6QkM",
    "cover": "https://i.ytimg.com/vi/7ARBJQn6QkM/hq720.jpg?sqp=...",
    "link": "https://www.youtube.com/watch?v=7ARBJQn6QkM",
    "category": ["technology", "Business"]
  }
]
```

**HTTP Status:** `200 OK`

---

## 🏗 Architecture

```mermaid
graph TB
    A["HTTP Request<br/>(GET /api/list or /api/filter)"]
    
    A --> B["server.ts<br/>HTTP Server & Routing"]
    
    B -->|Route Match| C["podcasts-controller.ts<br/>HTTP Handler Layer"]
    
    C --> D{Request Type}
    
    D -->|List Episodes| E["list-episodes.ts<br/>Service Layer"]
    D -->|Filter Episodes| F["filter-episodes.ts<br/>Service Layer"]
    
    E --> G["podcasts-repository.ts<br/>Data Access Layer"]
    F --> G
    
    G --> H["podcasts.json<br/>File Storage"]
    
    H -->|Read| I["PodcastModel<br/>TypeScript Interface"]
    
    I --> G
    G --> E
    G --> F
    E --> C
    F --> C
    
    C --> J["JSON Response<br/>200 OK"]
    
    J --> A
    
    style A fill:#e1f5ff
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style E fill:#e8f5e9
    style F fill:#e8f5e9
    style G fill:#fce4ec
    style H fill:#f1f8e9
    style I fill:#ede7f6
    style J fill:#c8e6c9
```

---

## 📚 Learning Objectives

This project demonstrates mastery of the following concepts:

### 1. **REST API Design**
   - HTTP methods (GET)
   - Proper endpoint naming conventions (`/api/resource`)
   - Query string parameters for filtering

### 2. **Node.js Architecture**
   - Native HTTP server without frameworks
   - Request routing based on URL and method
   - Server startup and port binding

### 3. **Modularization**
   - Separation into controllers, services, and repositories
   - Each module with a single responsibility
   - Clean imports and exports

### 4. **TypeScript Benefits**
   - Type safety with interfaces (`PodcastModel`)
   - Compile-time error detection
   - Better IDE support and autocompletion

### 5. **Data Persistence**
   - File-based storage (JSON)
   - Synchronous file reading
   - Data filtering and transformation

### 6. **Clean Code Practices**
   - Descriptive function and variable names
   - Consistent code formatting
   - Logical folder structure

---

## 🔮 Future Improvements

- 📝 **Add POST/PUT/DELETE** - Implement full CRUD operations
- 💾 **Database Integration** - Replace JSON with MongoDB or PostgreSQL
- 🔗 **Express/Fastify** - Use a proper web framework for scalability
- 🔐 **Authentication** - Add JWT or OAuth authentication
- 📖 **API Documentation** - Generate Swagger/OpenAPI docs
- ✅ **Testing** - Add unit and integration tests (Jest/Vitest)
- 🚀 **Error Handling** - Comprehensive error handling middleware
- 📊 **Pagination** - Add pagination to list endpoints
- 🔍 **Advanced Filters** - Filter by category, date, or other fields
- 📦 **Docker** - Containerize the application

---

## 👨‍💻 Author

**Maycon DMS**

- 🔗 [GitHub](https://github.com/MayconDMS)
- 💼 [LinkedIn](https://linkedin.com/in/maycon-dms)

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">

**Made with ❤️ during the DIO Node.js Course**

</div>
