# ActinVision – BACK
 
A small REST API (Node.js + Express + TypeScript) that exposes customer
satisfaction survey responses for the ActinVision internal portal.
 
The survey data is hard-coded in the code.
 
---
 
## Prerequisites
 
- **Node.js** ≥ 18 (developed with Node v24)
- **npm** (installed with Node)

Check your version with:
 
```bash
node -v
```
 
---
 
## Getting started

### 1. Clone repository

```bash
git clone https://github.com/Fonzy57/ActinVision-BACK.git
```
 
### 2. Install dependencies
 
```bash
npm install
```
 
### 3. Start in development mode
 
```bash
npm run dev
```
 
The API then runs on **http://localhost:5000**.

_You can change the port in the code if needed_
 
### 4. Build and run in production mode
 
```bash
npm run build   # compiles TypeScript to JavaScript into /dist
npm start       # runs the compiled server with Node
```
 
---
 
## Endpoint
 
| Method | URL                        | Description                                   |
| ------ | -------------------------- | --------------------------------------------- |
| GET    | `/responses`               | Returns all survey responses                  |
| GET    | `/responses?rating_min=4`  | Returns only responses with a rating **≥ 4**  |
 
If `rating_min` is not a valid number (or is outside the 1–5 range), the API
responds with **HTTP 400** and a readable error message.

You can test in your browser or with Postman.

---
 
## Technical notes
 
- **TypeScript** is used for type safety. The shape of a response is described
  once by the `SurveyResponse` interface (`src/types.ts`), which keeps the
  hard-coded data consistent.
- **`tsx watch src/index.ts`** (the `dev` script) runs the TypeScript directly,
  without a separate compilation step, and reloads the server automatically on
  every save. It is meant for development only. For production we use
  `build` + `start`, which compile to plain JavaScript and run the lighter,
  already-compiled output.
- **CORS** is enabled so a frontend running on another port is allowed to call
  the API from the browser.