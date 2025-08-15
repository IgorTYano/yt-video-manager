# Yt Video Manager

A TypeScript and Node.js application without any framework that provides a REST API for managing videos from YouTube, allowing you to list and filter episodes by creator name.

## Features

- List episodes with detailed information
- Filter episodes by creator name
- Categorize episodes for better organization
- REST API with JSON responses
- Built with TypeScript for type safety

## API Response Format

```typescript
[
    {
        podcastName: string;
        episodeName: string;
        videoId: string;
        thumbnail: string;
        link: string;
        categories: string[];
    }
]
```

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- TypeScript (installed as a dev dependency)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd yt-video-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development

- Start development server with hot-reload:
  ```bash
  npm run start:watch
  ```

- Build for production:
  ```bash
  npm run dist
  ```

- Start production server:
  ```bash
  npm run start:dist
  ```

## Project Structure

```
src/
  ├── controllers/    # Request handlers
  ├── models/         # Data models and types
  ├── repositories/   # Data access layer
  ├── routes/        # API routes
  ├── services/      # Business logic
  ├── utils/         # Utility functions
  ├── app.ts         # Application setup
  └── server.ts      # Server entry point
```

## API Endpoints

- `GET /list` - List all episodes
- `GET /creator?p=<name>` - Filter episodes by creator name

## License

This project is licensed under the ISC License.

## Acknowledgments

- Built with TypeScript and Node.js
- Uses a clean architecture pattern for maintainability
