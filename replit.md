# LegacyMind

## Overview
LegacyMind is a therapeutic AI platform designed to preserve memories, offer grief counseling, and simulate legacy. It features a suite of AI modules called Mind Architects (Omnia, Evan, Lena, Aiden, Mara, Riley, Michael, Caleb, Anna, Grace, Trevor, Maya, Nora, Riven, Simon, Alpha Mind) that facilitate structured memory intake, narrative transformation, ethical analysis, boundary enforcement, and grief support. The platform culminates in Alpha Mind, an interactive conversational AI that simulates a user's persona based on their recorded memories, complete with real-time authenticity scoring. It's a full-stack web application with a React frontend and Express backend, offering authenticated legacy preservation, comprehensive user profile management, and an admin dashboard.

## User Preferences
Preferred communication style: Simple, everyday language.
Updated main page tagline: "Preserve your story. Protect your legacy."
Emphasis on Legacy Mind Map connection between Omnia and Alpha Mind.

## Documentation

- **Internal Developer Manual (v1.1)**: See `docs/INTERNAL_DEVELOPER_MANUAL.md` for comprehensive technical documentation covering:
  - System architecture (frontend/backend stacks)
  - Data models (User, Session, Journal, ChatTurn, CompiledMindMap, etc.)
  - Codex system (12-volume question structure)
  - Alpha Mind authenticity scoring (embedding-based similarity)
  - Profile system and Harmonizer feature
  - Voice/Speech integration (ElevenLabs, OpenAI Whisper)
  - Email service (Resend via Replit connector)
  - Object storage (avatar uploads, file management)
  - Authentication and security model
  - Complete API route reference
  - Client components and hooks
  - Developer extensibility guidelines

## Recent Changes (November 26, 2025)

**Internal Developer Manual Updated to v1.1**: Enhanced documentation at `docs/INTERNAL_DEVELOPER_MANUAL.md` with:
- Comprehensive Codex system explanation (12 volumes, question loading)
- Alpha Mind authenticity scoring pipeline (embeddings, cosine similarity)
- Profile Harmonizer feature documentation
- Voice adapter architecture (OpenAI, ElevenLabs)
- Email service via Resend connector
- Object storage service for avatars
- Full API route reference (all 50+ endpoints)
- Client component inventory
- Configuration files reference

**Mind Architect Renaming**: Renamed all Mind Architects to use more relatable, human names:
- Orrin → Evan (The Sentinel Archivist)
- Lyra → Lena (The Resonant Scribe)
- Arion → Aiden (The Sentinel Historian)
- Selis → Mara (The Boundary Warden)
- Lumen → Riley (The Compassion Mirror)
- Icarus → Michael (The Strategic Analyst)
- Kairo → Caleb (The Ethical Compass)
- Vera → Anna (The Rational Witness)
- Eira → Grace (The Memory Curator)
- Vox → Trevor (The Amplifier)
- Echo → Maya (The Memory Playback Engine)
- Nova → Nora (The Integrator)
- Sable → Hannah (The Integrator - inactive)
- Omnia, Riven, and Simon remain unchanged

**Home Page Reorganization**: Architects are now grouped by classification:
- Lead Archivist (Omnia)
- Generalists (Aiden, Mara, Evan)
- Emotive (Riley, Grace)
- Analytical (Michael, Caleb, Anna)
- Creative (Lena, Trevor, Maya, Riven)
- Integrative (Nora)

**TypeScript Cleanup**: Resolved all TypeScript compilation errors across the codebase:
- Fixed JournalService.ingestChatTurn to support all 14 Mind Architects (previously limited to 4 roles)
- Removed legacy MemStorage class (950+ lines) with 25+ type mismatches
- Added proper TypeScript typing to client queries (AlphaMind.tsx, admin.tsx)
- Fixed MindMapCompiler singleton pattern usage
- Fixed Set/Map iterator compatibility issues

## Recent Changes (November 23, 2025)
**Journal Lock Fix**: Fixed critical bug where loading old chat sessions incorrectly showed "Journal Locked" messages. The UI now checks the ACTIVE journal status instead of the historical journal associated with the chat session, allowing users to continue conversations as long as an active journal exists.

**Shared Journal System for All AI Architects**: All 14 active Mind Architects (Omnia, Evan, Lena, Aiden, Mara, Riley, Michael, Caleb, Anna, Grace, Trevor, Maya, Nora, Riven) now share the same journal system. Previously, only Omnia had journal integration. Each architect now:
- Saves user messages and responses to the active journal
- Shows journal progress and token tracking in the sidebar
- Displays Mind Map button when 10K token threshold is reached
- Supports journal settings (title, subject, volume selection)
- Enforces journal locking after Mind Map compilation
- Contributes to the same shared journal for comprehensive legacy building

## System Architecture

### Frontend
- **Framework**: React 18 with Vite.
- **UI**: Tailwind CSS with shadcn/ui for a consistent dark theme.
- **State Management**: React Query for server state and API caching.
- **Routing**: Wouter for lightweight client-side routing.
- **Language**: Full TypeScript implementation.

### Backend
- **Runtime**: Node.js with Express.js.
- **API**: RESTful endpoints for session and chat management.
- **Session Management**: Cookie-based anonymous sessions with visitor ID tracking.
- **Rate Limiting**: In-memory rate limiting for messages and password resets.
- **AI Integration**: OpenAI GPT-4o-mini with file-based contextual system prompts.
- **Email Service**: Resend for transactional emails (verification, welcome, password reset) using Replit's connector.

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM.
- **Schema**: Tables for users, sessions, intake profiles, chat sessions, journal entries, and extracted fragments.
- **User Profiles**: Extended schema for personal information.
- **Intake Profile System**: Structured JSONB storage for 6-volume Codex responses with fidelity scoring.
- **Journal Entry System**: Individual journal entries with 32K token threshold tracking, automatic closure and creation, and architect flavor tracking.
- **Fragment Storage**: Extracted fragments table with type, content, architect flavor, and user consent.
- **Memory System**: JSON file-based memory storage per assistant for conversation context.
- **Development Storage**: In-memory storage fallback for full intake profile and user management.

### Authentication and Authorization
- **Authentication**: Email/password and Google OAuth registration/login with email verification.
- **Session Persistence**: Cookie-based authentication.
- **Role-based Access**: Multi-tier role system (guest, user, admin) with protected routes.
- **Admin Dashboard**: For user management, chat monitoring, and analytics.
- **Profile Management**: Secure user profile editing.
- **Password Recovery**: Secure password reset flow with time-limited tokens.

### AI Assistant System
- **Architecture**: Separate system prompts and memory contexts for various AI architects (Omnia, Evan, Lena, Aiden, Mara, Riley, Michael, Caleb, Anna, Grace, Trevor, Maya, Nora, Riven, Simon, Alpha Mind) dynamically registered via `architect_manifest.json`.
- **Omnia Integration**: Comprehensive Codex intake system for fragment extraction with user consent.
- **Alpha Mind Simulation**: Memory-based persona simulation using OpenAI embeddings for authenticity scoring, providing Direct Quote % vs Creativity % metrics.
- **Contextual Memory**: Each assistant maintains separate memory files.
- **System Prompts**: File-based management with dynamic loading.
- **Intake Profile System**: Structured data collection via a 6-volume Codex.
- **User Context Awareness**: AI assistants receive user profile and role context.
- **Journal Entry System**: Automatically segments chat history into 32K token journal entries, tracking progress and architect flavor for Mind Map generation.
- **Mind Map Compilation**: Extracted fragments from Omnia are integrated into Mind Map volumes, enriching the Alpha Mind instruction set.
- **Voice Integration**: Cloud-based voice input/output (STT/TTS) with assistant-specific voices and a pluggable architecture (e.g., ElevenLabs for Omnia).

## External Dependencies

- **OpenAI API**: GPT-4o-mini for NLP, text-embedding-3-large for Alpha Mind similarity scoring, Whisper for speech-to-text.
- **ElevenLabs API**: Text-to-speech for Omnia using custom voice and `eleven_turbo_v2_5` model.
- **Neon Database**: PostgreSQL hosting.
- **Resend**: Transactional email service for verification, welcome, and password reset emails (using Replit connector).
- **Radix UI**: Comprehensive component library for accessible UI primitives.
- **Tailwind CSS**: Utility-first CSS framework.
- **React Query**: Server state management and API caching.
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL.
- **Vite**: Modern frontend build tool.