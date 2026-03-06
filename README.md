# LegacyMind

A therapeutic AI platform featuring two specialized assistants: **Omnia** (Mind Architect) and **Simon** (Grief Counselor & Companion). Built with React, Express.js, and OpenAI's GPT-4o-mini.

## Features

- **Two AI Assistants**:
  - **Omnia** (Mind Architect): Helps structure memories, values, stories, and legacy planning
  - **Simon**: Provides compassionate grief counseling and emotional support
  
- **Privacy & Security**:
  - Anonymous sessions with secure visitor tracking
  - Rate limiting (30 messages per 10 minutes per assistant)
  - No account required
  
- **Memory Integration**:
  - Contextual memory systems for both assistants
  - Persistent conversation context
  
- **Professional UI**:
  - Dark theme optimized for therapeutic conversations
  - Responsive design for all devices
  - Real-time chat with typing indicators

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   