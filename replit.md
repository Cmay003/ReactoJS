# ReactoJS - Custom JavaScript UI Library

## Project Overview

ReactoJS is an educational JavaScript UI library that demonstrates how modern frameworks like React work under the hood. This project includes:

1. **Core Library (`public/reacto.js`)** - A lightweight framework with virtual DOM, component system, state management, and event handling
2. **Documentation Website** - Interactive React-based documentation site showcasing the library
3. **Live Playground** - Real-time code editor for experimenting with ReactoJS
4. **Demo Applications** - Todo App and Weather Dashboard built to demonstrate library capabilities

## Purpose

To create an impressive demonstration project that:
- Shows deep understanding of modern framework internals
- Provides comprehensive, well-structured documentation
- Demonstrates practical applications through working demos
- Serves as an educational resource for learning framework concepts

## Project Structure

```
├── public/
│   └── reacto.js              # The custom UI library
├── client/
│   ├── src/
│   │   ├── components/        # React components for docs site
│   │   │   ├── theme-provider.tsx
│   │   │   ├── theme-toggle.tsx
│   │   │   ├── navigation.tsx
│   │   │   ├── code-block.tsx
│   │   │   └── feature-card.tsx
│   │   ├── pages/             # Documentation pages
│   │   │   ├── home.tsx       # Landing page
│   │   │   ├── documentation.tsx  # API reference
│   │   │   ├── playground.tsx     # Live code editor
│   │   │   ├── todo-demo.tsx      # Todo app demo
│   │   │   └── weather-demo.tsx   # Weather dashboard demo
│   │   └── App.tsx
│   └── index.html
├── server/
│   ├── routes.ts              # API endpoints
│   └── storage.ts             # In-memory storage
└── shared/
    └── schema.ts              # Shared types and schemas
```

## ReactoJS Library Features

### 1. Virtual DOM
- Efficient diffing algorithm
- Minimal DOM manipulation
- Tree reconciliation

### 2. Component System
- Class-based components
- Props and state management
- Component composition

### 3. Lifecycle Methods
- `componentWillMount()` - Before DOM insertion
- `componentDidMount()` - After DOM insertion
- `componentWillUpdate()` - Before re-render
- `componentDidUpdate()` - After re-render
- `componentWillUnmount()` - Before removal

### 4. State Management
- Reactive state updates
- Automatic re-rendering
- Functional setState support

### 5. Event System
- Declarative event handling
- Automatic event binding
- Supports all standard DOM events

## Documentation Site

### Pages

1. **Home** - Hero section, features grid, quick start, demo showcase
2. **Documentation** - Architecture overview, API reference with tabs, best practices
3. **Playground** - Live code editor with multiple examples
4. **Todo Demo** - Full-featured task management app
5. **Weather Demo** - Real-time weather data with API integration

### Design System

- **Color Scheme**: Dark mode primary with light mode support
- **Typography**: Inter for UI, JetBrains Mono for code
- **Components**: Built with Shadcn UI
- **Syntax Highlighting**: Prism.js for code blocks
- **Responsive**: Mobile-first design

## Technology Stack

### Frontend
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Tailwind CSS for styling
- Shadcn UI components
- Prism.js for syntax highlighting

### Backend
- Express.js server
- In-memory storage
- RESTful API endpoints

### Build Tools
- Vite for fast development
- TypeScript for type safety

## Key Features

### 1. Educational Focus
- Clear, well-commented code
- Comprehensive documentation
- Step-by-step examples
- Best practices guidance

### 2. Interactive Learning
- Live playground for experimentation
- Real-time code execution
- Multiple example templates
- Console logging for lifecycle events

### 3. Practical Demonstrations
- **Todo App**: State management, event handling, conditional rendering
- **Weather Dashboard**: Async operations, API integration, loading states

### 4. Professional Quality
- Beautiful, modern UI
- Responsive design
- Dark/light theme support
- Smooth animations and transitions

## Recent Changes

### Latest Updates (October 16, 2025)
- Created ReactoJS core library with full virtual DOM implementation
- Built comprehensive documentation website
- Implemented live playground with code editor
- Created Todo App and Weather Dashboard demos
- Added dark mode support with theme toggle
- Implemented responsive navigation
- Added syntax highlighting for code blocks

## API Endpoints

### Weather API
- `GET /api/weather?city={cityName}` - Get weather data for a city
  - Returns current conditions and 5-day forecast
  - Cached for performance

### Code Examples (Future)
- `GET /api/examples` - Get all code examples
- `POST /api/examples` - Create new code example

## User Preferences

### Development Style
- Focus on educational clarity over brevity
- Comprehensive documentation
- Clean, readable code
- Professional UI/UX design

### Design Choices
- Dark mode as default (better for code viewing)
- Vibrant blue (#3B82F6) as primary color
- Inter and JetBrains Mono fonts
- Card-based layouts
- Subtle animations

## Architecture Decisions

### Why Virtual DOM?
The virtual DOM is the cornerstone of modern frameworks. It provides:
- Declarative UI updates
- Efficient rendering
- Better performance than direct DOM manipulation

### Why Class Components?
Class components are easier to understand for learning purposes:
- Clear lifecycle methods
- Explicit state management
- Traditional OOP patterns

### Why In-Memory Storage?
For demo purposes, in-memory storage is sufficient:
- No database setup required
- Fast and simple
- Easy to reset and test

## Future Enhancements

### Potential Features
1. Functional components with hooks
2. Context API for global state
3. Router system for SPAs
4. Developer tools extension
5. Performance profiling
6. Component memoization
7. More demo applications

### Documentation Improvements
1. Video tutorials
2. Interactive quizzes
3. Challenge projects
4. Community examples
5. TypeScript support guide

## How to Use This Project

### For Judges/Reviewers
1. Visit the home page to understand the project
2. Read the documentation to see API comprehensiveness
3. Try the playground to test interactivity
4. Check the demos to see practical applications
5. Review the source code to evaluate implementation quality

### For Developers
1. Study the ReactoJS source code to learn framework internals
2. Experiment in the playground
3. Build projects using the demo apps as templates
4. Contribute improvements or new examples

## Notes

- This is an educational project designed to teach framework concepts
- ReactoJS is not production-ready (by design)
- Focus is on clarity and learning, not performance optimization
- All examples use plain JavaScript for accessibility
