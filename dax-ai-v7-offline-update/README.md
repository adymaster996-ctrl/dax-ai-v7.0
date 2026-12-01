# Dax AI v7 — Offline Update

A mobile-friendly, installable AI chat app with accounts, guest mode, saved chats, offline tools and a local device clock.

## Requirements

- Node.js 20 or newer
- A free Gemini API key from https://aistudio.google.com/

## Run locally

1. Unzip the project.
2. Copy `.env.example` to `.env` and add your `GEMINI_API_KEY` and a long random `SESSION_SECRET`.
3. Run `npm install`, then `npm start`.
4. Open `http://localhost:3000`.

## V7 Offline Update\n\n- Renamed the project to Dax AI v7 — Offline Update.\n- Added a live device clock and date response that works both online and offline, using the device time zone.\n\n
## Additional V7 offline tools

- Advanced scientific calculator with expression support (brackets, powers, square roots, trigonometry in degrees, logarithms, constants) and saved calculation history.
- Unit converter for length, mass, temperature, volume and time.
- Offline school planner with dated events.
- Countdown timer and stopwatch. Timers require the app page to remain open; browser/OS background limits may delay alerts.
- Clipboard history for copied text while the app is open, subject to browser clipboard permissions.
- Favourite answers saved locally (paste an answer into the save box).
- Text-to-notes organiser and local note saving.
- Offline flashcard creation and review.

These tools store their data in the browser's local storage on that device. They do not automatically sync to another device or account.

## Features

- **Accounts and guests:** Log in, Sign up, or Continue as guest. Guests get `GUEST_DAILY_LIMIT` messages a day, accounts get `USER_DAILY_LIMIT`. Passwords are hashed.
- **Saved chats:** accounts save chats on the server (they follow you across devices); guests save them in that browser.
- **Installable:** works as an app on phones and computers (see below).
- **Modes:** All-around (everyday answers, depth matched to the question) and Research (thorough, organized, separates what is established from what is uncertain, and suggests sources to check), Fast (short, straight-to-the-point answers) and Simple (plain words, short, easy to follow).
- **Google Search grounding** for current facts (turn off with `GEMINI_GROUNDING=false` if your model doesn't support it).

## Install it as an app (PWA)

Browsers only allow installing from **HTTPS** (or `localhost`), so deploy it first.

- **Android / Chrome / Edge / desktop:** open the site, then tap **Install app** in the sidebar (or the browser's install icon).
- **iPhone / iPad:** open the site in Safari, tap Share, then **Add to Home Screen**.
- **APK for Android:** once the site is live on HTTPS, paste its link into https://www.pwabuilder.com/ and download the Android package.

## Free tier notes

- Google's free tier has its own daily and per-minute caps, and they can change. When they're hit, the app shows a friendly "try again in a few minutes" message. Keep the daily limits in `.env` modest.
- On the free tier, Google may use your prompts to improve its products, so don't put anything private into the app.

## Deploy

Deploy to a Node.js host that supports environment variables (Render, Railway, Fly.io). Set `GEMINI_API_KEY` and `SESSION_SECRET` in the host's dashboard.

### Response actions

Every completed answer has a compact action bar underneath it:

- **Copy** copies the whole answer. **Regenerate** writes another answer to the same prompt and replaces that answer (if it fails or you press Stop, the old answer stays).
- **Read aloud** speaks the answer with your device's text-to-speech; press it again to stop. It is hidden on browsers that don't support speech.
- **Like / Dislike** mark the answer. The mark is saved with the chat on your device and included in Save all my data. Press it again to remove it.
- **Share** opens your device's share sheet, or copies the answer if sharing isn't available.
- Your own messages have an **Edit** (pencil) button. Edit, then **Send** to resend it; Dax answers again and any messages after it are removed (you are asked first). If the resend fails, your original messages are kept.
- While Dax is working, **Send** turns into a red **Stop** button. Stopping cancels the request and puts your message back in the box.

Photos and files are kept in memory only for the current page, so after you reload, Regenerate and Edit resend just the text.

### The + menu

The **+** button at the bottom-left of the message box opens a menu:

- **Scan a photo** (gallery) and **Take a photo** (camera): Dax describes the photo and reads any text in it.
- **Attach a file**: a PDF (up to about 2.8 MB) or a plain text file (txt, md, csv, json, code; up to about 400 KB). Dax reads it and answers about it. With no message it summarizes the file.
- **Research mode**: switches the Mode to Research.
- **Quick actions**: Summarize, Explain simply, Translate and Improve my writing put a starter into the message box for you to finish.

Later messages remember Dax's earlier answer about a photo or file, but not the photo or file itself. Photos and files need the internet.

### Scan a photo

The 📷 button next to the microphone scans a photo: it attaches a photo (from your gallery or camera). The photo is shrunk on your device, sent to Gemini together with your message, and Dax describes or answers questions about it. If you send a photo with no text, Dax describes it and reads out any text it can see.

- The chat keeps only a small thumbnail, not the full photo, so saved chats stay small. Dax sees the photo for that one message; for follow-up questions it remembers its own earlier description.
- A photo counts as one message. Photos need an internet connection.

### Offline mode

Once you've opened the app online once, it can open with no internet (it's an installable PWA). While offline:

- A yellow bar says you're offline.
- Dax answers a few basics on its own: greetings, the time and date, and simple maths like `12 * 7`. Anything else gets a short "ask me again when you're back online".
- Chats you already opened can still be read. New offline messages are saved on your device and sent to your account automatically when the internet returns.
- Gemini answers and voice chat need the internet.

### Voice chat (Talk button)

The 🎙 button next to Send opens a live voice conversation with Gemini (`gemini-3.8-live` by default). Allow microphone access when asked, and use headphones for the best result. When you press End, the spoken conversation is saved into the chat as text.

- Your API key stays on the server; the browser talks to `/api/live`, which relays to Google.
- One voice session counts as one message against the daily limit, and ends after `LIVE_MAX_SECONDS` (300 by default).
- Optional settings in `.env`: `GEMINI_LIVE_MODEL`, `GEMINI_LIVE_VOICE`, `LIVE_MAX_SECONDS`, `GEMINI_LIVE_SEARCH`.
- Needs HTTPS (or localhost) for the microphone, and a host that supports WebSockets (Render, Railway, Fly, etc.).

### Where your chats are saved

Chats are saved **on the device you use** (your browser's local storage), not on Render. Render only runs the AI connection, so a Render restart can't delete your chats.

- **💾 Save all my data** (sidebar, or in Settings) downloads your chats, photo thumbnails and a scrambled copy of your account as a `.json` file. **⬆ Load saved data** loads one back, merging with what's already there. The login page also has **Restore from a backup file**, for a new device or a wiped server. Keep the file private. Use these to move chats between your phone and computer, or to keep a copy.
- Chats are per device and per browser. They are lost if you clear the site's data in your browser, use a private window, or uninstall the app. Save a backup now and then.
- Installing the app to your home screen helps browsers keep the data.
- Each browser stores up to 100 chats.

### Settings menu

The **⚙ Settings** button at the bottom of the sidebar opens a menu with your account, the Gemini connection status, Save/Load backup, Install app, the setup guide and Log out. Tap outside it or press Esc to close it.

### Accounts

Accounts (email + password) are stored on the server, so on Render's free plan they are wiped on restart. After you sign in, this device keeps a scrambled (hashed) copy of your account. If the server forgets it, logging in again with the same email and password restores the account automatically, and your chats (saved on this device) are all still there. This only works on a device you signed in on before; on a new device, sign up again and use Load backup. For solo use, the simplest setup is guest mode: set `ALLOW_SIGNUP=false` and keep `ALLOW_GUEST=true`. To keep accounts permanently, set up a free Postgres database and add its link as `DATABASE_URL` (Neon works). Tables are created automatically, and the startup log says `Storage: Postgres`. Daily limits are kept in memory and reset on restart.

AI output may be incorrect. Verify important facts and calculations.

## V6 intelligence and hybrid offline update
- Added local saved facts/memory that is included as context in future online chats on the same browser/device.
- Added offline calculator, basic explanations, study notes, common spelling suggestions, chat summaries, and saved-fact recall. These run in the browser without Render or Gemini.
- Added quick actions for study help, spelling, chat summaries, and saved memory. The same shortcuts use Gemini when online and local handling when offline.
- Added follow-up suggestion chips after completed answers.
- Strengthened Research mode instructions to verify claims when Google Search grounding is available and to say when verification is unavailable.
- Existing chat backup now includes local memory facts.

Note: local memory is device/browser-specific. It is not automatically synced between devices. Use Save All My Data / backup to export it. Offline explanations and spelling are intentionally limited; they do not replace online research or a full language checker.


## V6 Intelligence Evolution additions
- Personality presets and adaptive/short/detailed answer length (stored in this browser; sent with online requests).
- Research mode uses Gemini Google Search grounding when `GEMINI_GROUNDING=true` (default) and displays returned grounded source URLs when provided by Gemini.
- Theme customization: Midnight, Dark, Purple and Light.
- Local task assistant: add, list, complete and delete tasks; task data stays in this browser and does not require the server.

## V6 update: coding mode, chat search and pinned chats

- Added **Coding mode** (+ menu and Mode list) with Write, Debug, Explain and Improve code shortcuts. Code in answers shows in code blocks with a Copy button. Needs internet.
- Added **chat search** (sidebar Chat History, or + menu → Search chats). Searches titles and message text.
- Added **pinned chats**. Pin from any chat row, filter pinned only, or open them from + menu → Pinned chats. Pins are included in backups.
- Settings → Appearance now has: theme (Midnight, Dark, Purple, Light), accent colour (6 presets + any custom colour), text size (Small, Medium, Large) and Reset appearance. Choices are saved on the device and included in backups.
- **Automatic offline mode:** Dax checks the connection by itself (wifi/data AND whether the Dax server can be reached) every few seconds and whenever you return to the app. A pill at the top right shows Online/Offline. If the server is asleep, restarting or down, or the wifi has no internet, Dax switches to offline mode on its own, and switches back when the connection returns. The app page is saved on the device, so it opens even when the server is off. Offline mode never needs the server: it handles maths, time/date, saved study topics, spelling checks, chat summaries and saved facts. Open the app online once first so it can save itself.
- **Offline mode switch** in the sidebar, right above Settings and Save Data. Turn it on to force offline mode: nothing is sent to the server and only the built-in offline tools answer. It stays on after closing the app until you turn it off. With it off, Dax keeps detecting the connection automatically.


## V7 Offline Update

This build includes a local offline tools panel with a compact dictionary, local text-document storage/search (TXT/MD/CSV), basic study-note extraction, basic practice prompts, local chat search, common spelling corrections, a small educational fact collection, device text-to-speech, browser speech recognition where supported, and a basic code-structure scanner.

Important limitations: PDF/DOCX parsing, image understanding, advanced offline writing/code generation, and offline translation are not enabled because their parsers/models/language packs are not bundled. Voice recognition depends on browser/device support and may require connectivity. Offline memory and chat search use this browser's local storage and are not automatically synced across devices.


## V7 online productivity additions
- Answer modes: Quick, Detailed, Explain Like I'm 12, and Professional.
- Chat folders: assign chats to named folders and filter by the built-in folder names.
- Daily Knowledge: a rotating saved fact, available offline.
- Custom shortcuts: save reusable prompts in Settings.
- Export current chat as TXT or print/save as PDF.
- Existing online features retained: photo/camera maths questions, chat search, pinned chats, quick response actions, follow-up prompts, context from recent messages, and online/offline status.

Provider note: this project currently configures Gemini as its only online provider. A true multi-model switcher requires adding and configuring other provider integrations and API credentials; it is not enabled by this update.

## Additional V7 AI upgrades

- **Chat branching:** use the branch icon beneath an assistant answer to create a separate chat from that point. The original conversation remains unchanged.
- **Advanced Memory:** Settings → Advanced Memory lets you add, view, edit and delete individual saved facts or preferences. Memories are stored locally in this browser/device.
- **Smart Response Modes:** choose Fast Mode, Balanced Mode or Deep Thinking from the composer mode selector.
- **Chat Search & Folders:** search conversation titles and message text, filter by folder, and move chats into custom folders from the chat list.
- **Deep Research Mode:** select Deep Research in the composer mode selector or the + menu. It uses Gemini Google Search grounding when configured and available to compare sources and build a report.
- **Advanced Math Solver:** select Advanced Math Solver in the composer mode selector or + menu, then type the maths question directly into the message bar. Advanced AI solving requires an online Gemini connection; basic local calculations remain available offline.

## Additional integrated studios

This build includes four additional in-app studio cards:
- Quiz Generator: guides Gemini to quiz one question at a time, mark answers and keep a score in the conversation.
- Data Analysis Studio: accepts CSV and JSON as text attachments or pasted data, then asks Gemini to inspect, summarise and analyse the supplied data.
- Personal AI Planner: opens the existing on-device task manager; tasks remain stored locally in the browser on that device.
- Creative Studio: guides brainstorming and mind-map-style outlines in the normal Dax AI chat.

No Live Web Search feature was added. These studios use the existing Dax AI chat and task features.
## V7 integrated studio additions

This update adds in-app studio cards for Answer Comparison, Step-by-Step Solver, Voice Typing, Presentation Maker, Flashcard Maker, Homework Scanner, PDF Chat, Diagram Maker, Code Playground, File Converter, Smart Notes, AI Summarizer, Goal Tracker, AI Tutor, Custom AI Personality, Knowledge Library and Prompt Builder. Existing app features are reused where available: browser speech synthesis for reading answers aloud, PDF/image attachment support, chat export, saved tasks, memory and personality settings, and local notes/documents.

The Code Playground runs pasted HTML/CSS/JavaScript in a sandboxed preview iframe with a restrictive content policy. Voice typing depends on browser speech-recognition support and microphone permission. AI-powered studios use the existing Gemini chat endpoint and therefore require internet and a configured Gemini key. Presentation Maker and File Converter currently return copyable structured content through chat; they do not generate native PowerPoint or Word files in this build.

## Offline priority upgrades

- Advanced calculator with local calculation history, unit converter, calendar/planner, alarm, countdown timer and stopwatch. Alarm and timer alerts require the app page to remain open and active.
- Clipboard history, favourite answers, text-to-notes, offline flashcards, saved TXT/MD/CSV documents and document-based practice quizzes.
- Offline dictionary, saved-notes search, study progress tracker, maths/science formula library, saved AI answers library and a basic offline homework helper.
- These tools store data in this browser on this device. They do not require Gemini, Render or Wi-Fi. Save answers and study materials before going offline. The offline homework helper is limited to basic arithmetic and its built-in topics; it is not a full AI model.


## V7 productivity and personalization upgrades

- Storage Manager estimates localStorage usage for this browser/device; the figure is approximate and does not include all browser-managed storage.
- Chat Pinning was already present and remains available in chat history. Chat Rename is now available beside each saved conversation.
- Chat Themes now includes Ocean, Forest and Sunset palettes, alongside the existing themes and custom accent colours.
- Quick Actions were already present; Explain Simply is retained and an Answer Confidence Check prompt has been added. Confidence labels are generated by the AI and are not independently verified scores.
- Backup and Restore were already present; backup files now also include the offline timetable.
- Offline Timetable lets users add and remove weekly day/time/subject entries. Entries are stored locally and included in backups.

These additions use local browser storage and require no internet for the storage manager or timetable. Chat renaming, pinning, themes and quick-action prompts work within the existing app.


## Friendly offline chat
Dax now has built-in casual conversation replies for greetings, check-ins, thanks, goodbyes, and common small-talk messages. These replies run locally without Wi-Fi or the Gemini API. Offline small talk is rule-based rather than a full generative AI conversation.


## Online mode upgrades (December 2026)

The online Dax AI Studios now include guided workflows for web research and fact checking (using the server's existing Gemini Google Search grounding), multi-answer generation, conversation-context follow-ups, smart follow-up suggestions, website code generation, code debugging, image-generation prompt writing, YouTube transcript summarising, response-style selection, saved-memory access, translation, task-workflow planning, and instruction-based regeneration.

The voice assistant card opens the existing Gemini Live voice-chat feature. Conversation context uses recent chat history and the existing on-device memory feature. The new website builder produces code that can be copied into the existing Code Playground for a local preview.

Limitations: image generation currently creates a detailed image prompt only; it does not render an image in this app. YouTube summaries require accessible transcript/captions or text pasted by the user; a link alone may not provide the video contents. Task automation creates plans and checklists; it does not perform external actions. Web research and fact checking depend on the server's configured Gemini API key and Google Search grounding.

## V7 interface refresh
- Redesigned the Settings dialog with a responsive two-column dashboard on wider screens and stacked cards on phones. Existing setting controls and IDs are preserved.
- Redesigned the Live voice conversation screen with a session header, animated voice orb, transcript panel, microphone guidance and a clearer end-call control. Existing voice-chat element IDs and WebSocket behaviour are preserved.
- Refreshed the sign-in / sign-up page with a new welcome layout, improved mobile styling, clearer account copy and a show/hide password control. Existing login, signup, guest and backup-restore endpoints remain unchanged.
- Updated the service-worker cache name so browsers can fetch the refreshed interface assets.


## Dax AI V7 – New Feature Pack
- AI Debate Mode, Assumption Detector, Knowledge Gap Detector and Smart Error Recovery prompt modes.
- Answer Personaliser and Custom Instructions saved locally on this device.
- AI Mind Map Maker, AI Diagram Explainer (attach an image), Interactive Coding Tutor, AI Spreadsheet Assistant and AI Report Generator.
- Temporary Chat skips saving messages to local chat history.
- Conversation Summary sends the current conversation to the AI for a summary.
- Message Reactions add Helpful / Unclear feedback controls alongside the existing feedback controls.
- Chat Lock uses WebAuthn platform authentication where the browser/device supports it.

AI-powered tools require internet access and the configured Gemini backend. Mind maps are returned as structured text, not a separately rendered interactive graphic. Chat Lock support depends on HTTPS, browser support and device authentication setup. Temporary chat is not saved to local chat history, but it is not a forensic privacy or server-side deletion feature; avoid entering sensitive information. 
