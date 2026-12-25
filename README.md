# Flare AI

Flare AI is an AI chat platform built for schools. It is a web application powered by Flare's own model line.

Flare AI is a hosted service operated exclusively by the Flare team. As with ChatGPT or Claude, hosting, model serving and data storage all take place on Flare Corporation's own private servers. The software is not offered for self-hosting by third parties.

## Announcement: Flare Crypton 4

Flare AI officially introduces **Flare Crypton 4**, built on qwen3.5:4b. It is live on the site and replaces Flare Tentium.

- **Vision (Beta):** understands photos and screenshots: description, visual questions and reading UI content.
- **Reasoning:** works through logic, math and multi-step tasks.
- **Local:** runs on Flare hardware through Ollama.

## Overview

- **Data stays on Flare servers.** Conversations, files and memories are stored on Flare Corporation's own servers under the Flare team's control. Firebase is used for authentication only.
- **Safe for students.** Age confirmation, automated age-suspicion review, an appeals workflow and administrator controls are part of the core product.
- **Operable by a small team.** A built-in admin dashboard provides server monitoring, account moderation, feedback analytics and announcements without external tooling.

## Features

**Chat**
- Streaming responses with three modes: Fast Answers, DeepThink (extended reasoning) and Feynman
- Feynman mode: the user explains a topic, the AI acts as a curious student who asks questions and finally grades the explanation
- Run Python: Python code blocks in answers can be executed directly in the browser, inside an isolated Web Worker with a timeout, so no server load is created
- Persistent chats, regeneration, like/dislike feedback with a reason
- Per-user long-term memories
- File attachments with text extraction; images are read directly by the model's vision (Beta)
- Web search that starts automatically when a question needs current information, with the visited sites shown while searching
- Voice input, camera capture and text-to-speech playback of answers
- Interface languages: Azerbaijani, English, Turkish

**Accounts and safety**
- Google sign-in
- Age confirmation and automated age-suspicion review
- Account freezing, permanent banning and per-user data deletion
- Appeals workflow
- Message limits per time window and a per-user storage quota

**Administration**
- Server Control: live CPU, GPU and RAM usage, temperature history, uptime and loaded models
- Account moderation, age suspicions and appeals
- Feedback analytics from likes and dislikes, with export for model improvement
- Announcements with images and video shown in the in-app notifications page
- Automatic daily backups

## The model

Flare AI runs **Flare Crypton 4**, developed and operated by Flare Corporation.

- **Base:** qwen3.5:4b, served locally through Ollama. No user message is sent to a third-party AI provider.
- **Behavior:** its own identity and rules; it does not present guesses as facts and treats attached content as data rather than instructions.
- **Modes:** Fast Answers, DeepThink (larger answer budget) and Feynman.

## Architecture

```
Client (React web app)
        |
        |  HTTPS (Cloudflare Tunnel)
        v
FastAPI backend  ---->  Ollama (Flare Crypton 4)
        |
        +----> Firebase Auth (token verification)
        +----> Local storage (chats, files, memories, SQLite)
        +----> Tesseract OCR (documents)
        +----> Web search
        +----> Speech synthesis

Browser only: Pyodide (Python execution in a Web Worker)
```

## Technology

| Layer | Stack |
| --- | --- |
| Backend | Python, FastAPI, Uvicorn, SQLite |
| Model serving | Ollama, Flare Crypton 4 (qwen3.5:4b base) |
| Frontend | React 18, Vite, react-markdown, highlight.js |
| Code execution | Pyodide (client side) |
| Authentication | Firebase Auth |
| OCR | Tesseract (Azerbaijani, Russian, English) |
| Exposure | Cloudflare Tunnel |

## Data and privacy

User data is stored on disk on Flare Corporation's servers, separated per user into files, memories and chats. Conversations are never used to call external AI services. Secrets, credentials and user data are excluded from source control, and internet exposure goes only through a Cloudflare Tunnel, never through an open backend port.

## Credits

Flare AI was created by **Azizli Aziz** and **Claude** (Anthropic) working together.

- **Azizli Aziz**: project owner, lead developer and AI engineer, Flare Corporation. Vision, product decisions, models, infrastructure and testing.
- **Claude** ([Anthropic](https://www.anthropic.com)): co-developer. Code, architecture, documentation and tooling.

Flare AI is built on the following open technologies:

- [Qwen](https://github.com/QwenLM) by Alibaba Cloud, the base of Flare Crypton 4
- [Ollama](https://ollama.com) for local model serving
- [FastAPI](https://fastapi.tiangolo.com) and [Uvicorn](https://www.uvicorn.org) for the backend
- [React](https://react.dev), [Vite](https://vitejs.dev) for the web app
- [Firebase Authentication](https://firebase.google.com) for sign-in
- [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) for text recognition in documents
- [Pyodide](https://pyodide.org) for in-browser Python execution
- [edge-tts](https://github.com/rany2/edge-tts) for speech synthesis
- [DDGS](https://github.com/deedy5/ddgs) for web search
- [Cloudflare Tunnel](https://www.cloudflare.com/products/tunnel/) for secure public access

All third-party names and trademarks belong to their respective owners.

## License

Proprietary. Copyright (c) 2026 Flare Corporation. All rights reserved. See [LICENSE](LICENSE).