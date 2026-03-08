import { useState, useEffect, useCallback } from "react";

const SLIDES = [
  {
    id: "title",
    type: "title",
    badge: "Welcome",
    title: "Node.js",
    subtitle: "From Zero to API Hero",
    tagline: "Build your first server & CRUD API with Express",
    accent: "#f59e0b",
  },
  {
    id: "what-is-node",
    type: "analogy",
    badge: "Chapter 1",
    title: "What is Node.js?",
    accent: "#10b981",
    analogy: {
      icon: "🍳",
      title: "Think of it like a Restaurant Kitchen",
      points: [
        { icon: "🌐", label: "Browser JS", desc: "The dining room — where customers interact" },
        { icon: "🍳", label: "Node.js", desc: "The kitchen — where the real work happens behind the scenes" },
        { icon: "👨‍🍳", label: "Your Code", desc: "The chef — writing recipes (logic) that Node executes" },
        { icon: "📦", label: "npm packages", desc: "Pre-made ingredients — don't reinvent the wheel!" },
      ],
    },
    explanation:
      "Node.js lets JavaScript run OUTSIDE the browser — on a server, your computer, or in the cloud. Same language, completely different environment.",
  },
  {
    id: "node-vs-browser",
    type: "compare",
    badge: "Chapter 1",
    title: "Browser JS vs Node.js",
    accent: "#818cf8",
    left: {
      title: "🌐 Browser",
      color: "#3b82f6",
      items: [
        "Manipulates the DOM",
        "Handles user clicks & events",
        "Runs inside Chrome / Firefox",
        "Access: window, document",
        "Limited file system access",
      ],
    },
    right: {
      title: "⚙️ Node.js",
      color: "#10b981",
      items: [
        "No DOM — it's a server!",
        "Handles HTTP requests",
        "Runs on your machine / cloud",
        "Access: process, fs, os",
        "Full file system access",
      ],
    },
    footer: "Same JavaScript syntax — totally different superpowers! 🦸",
  },
  {
    id: "event-loop",
    type: "eventloop",
    badge: "Chapter 1",
    title: "The Event Loop — Non-Blocking Magic",
    accent: "#f59e0b",
    analogy: "Imagine a single barista who takes orders, starts the coffee machine, then takes MORE orders while the coffee brews — never just standing there waiting.",
    steps: [
      { icon: "📨", label: "Request arrives", color: "#3b82f6" },
      { icon: "⚡", label: "Node registers callback", color: "#f59e0b" },
      { icon: "🔄", label: "Keeps processing other requests", color: "#10b981" },
      { icon: "✅", label: "Callback fires when done", color: "#a855f7" },
    ],
  },
  {
    id: "npm",
    type: "npm",
    badge: "Chapter 2",
    title: "npm — Node Package Manager",
    accent: "#ef4444",
    analogy: "npm is like an App Store for code. Instead of building everything from scratch, you install packages others already made.",
    commands: [
      { cmd: "npm init -y", desc: "Create a new project (package.json)" },
      { cmd: "npm install express", desc: "Install the Express framework" },
      { cmd: "npm install nodemon --save-dev", desc: "Hot-reload on file changes" },
      { cmd: "node index.js", desc: "Run your server" },
    ],
    tip: "package.json is like your project's recipe card — it lists all ingredients (dependencies) your app needs.",
  },
  {
    id: "first-script",
    type: "code",
    badge: "Chapter 2",
    title: "Your First Node.js Script",
    accent: "#10b981",
    description: "No browser needed. Just create a .js file and run it with Node!",
    code: `// hello.js
const os = require('os');
const fs = require('fs');

// Access system info — impossible in a browser!
console.log('Hello from Node.js! 👋');
console.log('Running on:', os.platform());
console.log('CPU Cores:', os.cpus().length);

// Write to a file — also impossible in browser!
fs.writeFileSync('hello.txt', 'Node.js wrote this!');
console.log('File created successfully ✅');`,
    output: `Hello from Node.js! 👋
Running on: win32
CPU Cores: 8
File created successfully ✅`,
    runCmd: "node hello.js",
  },
  {
    id: "what-is-express",
    type: "analogy",
    badge: "Chapter 3",
    title: "What is Express?",
    accent: "#f59e0b",
    analogy: {
      icon: "🏨",
      title: "Express is like a Hotel Concierge",
      points: [
        { icon: "🚪", label: "Routes", desc: "Different room doors — each URL path goes somewhere specific" },
        { icon: "💁", label: "Middleware", desc: "The concierge checks you in before you reach your room" },
        { icon: "📮", label: "req (Request)", desc: "The guest's request — what they want, with ID & luggage" },
        { icon: "📬", label: "res (Response)", desc: "What the hotel sends back — keys, info, or 'room unavailable'" },
      ],
    },
    explanation:
      "Express is a minimal framework that makes building HTTP servers with Node.js fast and intuitive. It handles routing, middleware, and responses.",
  },
  {
    id: "setup",
    type: "setup",
    badge: "Chapter 3",
    title: "Project Setup",
    accent: "#818cf8",
    steps: [
      {
        num: "01",
        title: "Create project folder",
        code: "mkdir my-api && cd my-api",
      },
      {
        num: "02",
        title: "Initialize npm",
        code: "npm init -y",
      },
      {
        num: "03",
        title: "Install Express",
        code: "npm install express",
      },
      {
        num: "04",
        title: "Install nodemon (dev tool)",
        code: 'npm install nodemon --save-dev\n// Add to package.json scripts:\n"dev": "nodemon index.js"',
      },
      {
        num: "05",
        title: "Create your entry file",
        code: "// Create: index.js\ntouch index.js",
      },
    ],
  },
  {
    id: "first-server",
    type: "code",
    badge: "Chapter 3",
    title: "Your First Express Server",
    accent: "#10b981",
    description: "Just 10 lines to have a live web server running!",
    code: `// index.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware: parse incoming JSON bodies
app.use(express.json());

// A simple route — responds to GET /
app.get('/', (req, res) => {
  res.json({ message: 'Hello from Express! 🚀' });
});

// Start listening for requests
app.listen(PORT, () => {
  console.log(\`Server running at http://localhost:\${PORT}\`);
});`,
    output: `Server running at http://localhost:3000

# Visit in browser or use Thunder Client:
GET http://localhost:3000
→ { "message": "Hello from Express! 🚀" }`,
    runCmd: "npm run dev",
  },
  {
    id: "http-methods",
    type: "crud",
    badge: "Chapter 4",
    title: "HTTP Methods = CRUD Operations",
    accent: "#f59e0b",
    subtitle: "Every API is built on 4 core operations",
    items: [
      { method: "GET", crud: "Read", color: "#3b82f6", icon: "👀", desc: "Fetch data from the server", example: "GET /books" },
      { method: "POST", crud: "Create", color: "#10b981", icon: "➕", desc: "Send new data to create", example: "POST /books" },
      { method: "PUT", crud: "Update", color: "#f59e0b", icon: "✏️", desc: "Replace existing data", example: "PUT /books/1" },
      { method: "DELETE", crud: "Delete", color: "#ef4444", icon: "🗑️", desc: "Remove data from server", example: "DELETE /books/1" },
    ],
  },
  {
    id: "get-all",
    type: "code",
    badge: "Chapter 4 — GET",
    title: "GET — Read All Items",
    accent: "#3b82f6",
    description: "Return the full list of items. Like asking 'show me everything in the database.'",
    code: `// Our in-memory 'database' (array)
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert Martin' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas' },
];

// GET /books — returns all books
app.get('/books', (req, res) => {
  res.json(books); // Send array as JSON
});

// GET /books/:id — returns ONE book
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id); // :id from URL
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json(book);
});`,
    output: `GET http://localhost:3000/books
→ [
    { "id": 1, "title": "Clean Code", "author": "Robert Martin" },
    { "id": 2, "title": "The Pragmatic Programmer", ... }
  ]

GET http://localhost:3000/books/1
→ { "id": 1, "title": "Clean Code", "author": "Robert Martin" }`,
    runCmd: "GET /books",
    methodColor: "#3b82f6",
  },
  {
    id: "post",
    type: "code",
    badge: "Chapter 4 — POST",
    title: "POST — Create a New Item",
    accent: "#10b981",
    description: "Receive data in req.body and add it to our collection. Like submitting a form.",
    code: `// POST /books — create a new book
app.post('/books', (req, res) => {
  // req.body contains the JSON we sent
  const { title, author } = req.body;

  // Validation — don't trust user input!
  if (!title || !author) {
    return res.status(400).json({ 
      error: 'Title and author are required' 
    });
  }

  // Create new book object
  const newBook = {
    id: books.length + 1, // Simple ID generation
    title,
    author,
  };

  books.push(newBook); // Add to our array
  res.status(201).json(newBook); // 201 = Created ✅
});`,
    output: `POST http://localhost:3000/books
Body: { "title": "JavaScript: The Good Parts", "author": "Douglas Crockford" }

→ 201 Created
→ { "id": 3, "title": "JavaScript: The Good Parts", "author": "Douglas Crockford" }`,
    runCmd: "POST /books",
    methodColor: "#10b981",
  },
  {
    id: "put",
    type: "code",
    badge: "Chapter 4 — PUT",
    title: "PUT — Update an Existing Item",
    accent: "#f59e0b",
    description: "Find the item by ID from the URL, then replace its data with what was sent.",
    code: `// PUT /books/:id — update a book by ID
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;

  // Find the index of the book
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  // Update the book, keeping its original ID
  books[index] = { id, title, author };

  res.json(books[index]); // Return the updated book
});`,
    output: `PUT http://localhost:3000/books/1
Body: { "title": "Clean Code (2nd Edition)", "author": "Robert Martin" }

→ 200 OK
→ { "id": 1, "title": "Clean Code (2nd Edition)", "author": "Robert Martin" }`,
    runCmd: "PUT /books/:id",
    methodColor: "#f59e0b",
  },
  {
    id: "delete",
    type: "code",
    badge: "Chapter 4 — DELETE",
    title: "DELETE — Remove an Item",
    accent: "#ef4444",
    description: "Find the item by ID and remove it. Gone for good (in a real DB it would be removed from storage).",
    code: `// DELETE /books/:id — remove a book by ID
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  // Remove 1 item at 'index'
  const deleted = books.splice(index, 1);

  res.json({ 
    message: 'Book deleted successfully ✅',
    deleted: deleted[0]
  });
});`,
    output: `DELETE http://localhost:3000/books/2

→ 200 OK
→ { 
    "message": "Book deleted successfully ✅",
    "deleted": { "id": 2, "title": "The Pragmatic Programmer", ... }
  }`,
    runCmd: "DELETE /books/:id",
    methodColor: "#ef4444",
  },
  {
    id: "middleware",
    type: "middleware",
    badge: "Chapter 5",
    title: "Middleware — The Bouncer at the Club",
    accent: "#a855f7",
    analogy: "Middleware runs BEFORE your route handler. Every request passes through it — like a bouncer checking IDs before you enter.",
    flow: [
      { label: "Request", icon: "📨", color: "#64748b" },
      { label: "Logger", icon: "📝", color: "#a855f7", desc: "Log every request" },
      { label: "Auth Check", icon: "🔐", color: "#ef4444", desc: "Is user logged in?" },
      { label: "JSON Parser", icon: "⚙️", color: "#f59e0b", desc: "Parse req.body" },
      { label: "Route Handler", icon: "🎯", color: "#10b981", desc: "Your code runs here" },
      { label: "Response", icon: "📬", color: "#64748b" },
    ],
    code: `// Custom logging middleware
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  next(); // MUST call next() to continue!
});

// Built-in: parses JSON request bodies
app.use(express.json());`,
  },
  {
    id: "full-app",
    type: "fullapp",
    badge: "Chapter 6",
    title: "The Complete Books API",
    accent: "#10b981",
    subtitle: "All routes in one file — your first real REST API!",
    routes: [
      { method: "GET", path: "/books", color: "#3b82f6", desc: "Get all books" },
      { method: "GET", path: "/books/:id", color: "#3b82f6", desc: "Get one book" },
      { method: "POST", path: "/books", color: "#10b981", desc: "Create a book" },
      { method: "PUT", path: "/books/:id", color: "#f59e0b", desc: "Update a book" },
      { method: "DELETE", path: "/books/:id", color: "#ef4444", desc: "Delete a book" },
    ],
    structure: `my-api/
├── node_modules/       ← installed packages
├── index.js            ← your server code
├── package.json        ← project config
└── package-lock.json   ← exact dependency versions`,
  },
  {
    id: "testing",
    type: "testing",
    badge: "Chapter 7",
    title: "Testing Your API",
    accent: "#818cf8",
    tools: [
      {
        name: "Thunder Client",
        icon: "⚡",
        color: "#818cf8",
        desc: "VS Code extension — test APIs without leaving your editor",
        recommended: true,
      },
      {
        name: "Postman",
        icon: "📮",
        color: "#f59e0b",
        desc: "Dedicated API testing app — great for team collaboration",
      },
      {
        name: "curl",
        icon: "💻",
        color: "#10b981",
        desc: "Command-line HTTP client — fast and scriptable",
        code: `curl -X POST http://localhost:3000/books \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Node.js in Action","author":"Harter"}'`,
      },
    ],
  },
  {
    id: "summary",
    type: "summary",
    badge: "You made it! 🎉",
    title: "What You've Learned",
    accent: "#f59e0b",
    learned: [
      { icon: "⚙️", text: "Node.js runs JavaScript on the server" },
      { icon: "📦", text: "npm manages packages & dependencies" },
      { icon: "🚀", text: "Express makes building servers easy" },
      { icon: "🔀", text: "Routes map URLs to handler functions" },
      { icon: "🛡️", text: "Middleware processes requests before routes" },
      { icon: "📋", text: "CRUD: GET, POST, PUT, DELETE" },
    ],
    next: [
      "Connect a real database (MongoDB, PostgreSQL)",
      "Add JWT Authentication",
      "Organize routes with Express Router",
      "Deploy to Render, Railway, or Azure",
      "Learn input validation with Joi or Zod",
    ],
  },
];

// ── Token-based Syntax Highlighter ──────────────────────────────────────────
// Scans each character once, emits typed tokens — no regex-on-HTML corruption.

const KEYWORDS = new Set([
  "const","let","var","function","return","if","else","require","import",
  "export","new","async","await","app","parseInt","findIndex","find",
  "push","splice","use","delete","typeof","true","false","null","undefined",
]);
const METHODS = new Set(["res","req","next","console","fs","os","express","process"]);
const HTTP_METHODS = new Set(["get","post","put","json","status","send","listen"]);

const TOKEN_COLORS = {
  comment:  { color: "#6b7280", fontStyle: "italic" },
  string:   { color: "#86efac" },          // green-300
  keyword:  { color: "#f472b6", fontWeight: 700 }, // pink-400
  method:   { color: "#60a5fa" },          // blue-400
  httpVerb: { color: "#34d399" },          // emerald-400
  number:   { color: "#fb923c" },          // orange-400
  punct:    { color: "#94a3b8" },          // slate-400
  plain:    { color: "#e2e8f0" },          // slate-200
};

function tokenizeLine(line) {
  const tokens = [];
  let i = 0;

  // Full-line comment check
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//")) {
    tokens.push({ type: "comment", value: line });
    return tokens;
  }

  while (i < line.length) {
    // Inline comment
    if (line[i] === "/" && line[i + 1] === "/") {
      tokens.push({ type: "comment", value: line.slice(i) });
      break;
    }

    // String literals: single, double, backtick
    if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\" && j + 1 < line.length) { j += 2; continue; }
        if (line[j] === quote) { j++; break; }
        j++;
      }
      tokens.push({ type: "string", value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Template literal expression ${...} — already consumed inside backtick above,
    // but handle standalone $ sign gracefully
    if (line[i] === "$" && line[i + 1] === "{") {
      tokens.push({ type: "punct", value: "${" });
      i += 2;
      continue;
    }

    // Numbers
    if (/\d/.test(line[i]) && (i === 0 || /\W/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d.]/.test(line[j])) j++;
      tokens.push({ type: "number", value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers & keywords
    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[\w$]/.test(line[j])) j++;
      const word = line.slice(i, j);

      // Check what follows the identifier
      let k = j;
      while (k < line.length && line[k] === " ") k++;
      const isCall = line[k] === "(";
      const isDot = i > 0 && line[i - 1] === ".";

      let type = "plain";
      if (KEYWORDS.has(word))             type = "keyword";
      else if (METHODS.has(word))         type = "method";
      else if (HTTP_METHODS.has(word) && (isDot || isCall)) type = "httpVerb";

      tokens.push({ type, value: word });
      i = j;
      continue;
    }

    // Punctuation / operators
    if (/[{}()[\];:,=><+\-*/%!&|.\\^~]/.test(line[i])) {
      tokens.push({ type: "punct", value: line[i] });
      i++;
      continue;
    }

    // Whitespace & anything else — plain
    tokens.push({ type: "plain", value: line[i] });
    i++;
  }

  return tokens;
}

function HighlightedLine({ line }) {
  if (line === "") return <span>&nbsp;</span>;
  const tokens = tokenizeLine(line);
  return (
    <>
      {tokens.map((tok, idx) => (
        <span key={idx} style={TOKEN_COLORS[tok.type] || TOKEN_COLORS.plain}>
          {tok.value}
        </span>
      ))}
    </>
  );
}

// ── CodeBlock UI ─────────────────────────────────────────────────────────────
function CodeBlock({ code, output, runCmd, methodColor }) {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState("code");

  const copy = () => {
    navigator.clipboard.writeText(tab === "code" ? code : output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const accentColor = methodColor || "#f59e0b";

  return (
    <div style={{
      borderRadius: 14, overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.08)",
      background: "#0d1117", flex: 1, display: "flex", flexDirection: "column",
    }}>
      {/* ── Tab bar ── */}
      <div style={{
        display: "flex", alignItems: "center",
        background: "#161b22", padding: "0 16px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        gap: 4, flexShrink: 0,
      }}>
        {/* Window dots */}
        <div style={{ display: "flex", gap: 5, marginRight: 12 }}>
          {["#ef4444","#f59e0b","#22c55e"].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
          ))}
        </div>

        {["code","output"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: "none", border: "none",
            color: tab === t ? "#fff" : "#4b5563",
            padding: "10px 14px", cursor: "pointer",
            fontSize: 11, fontFamily: "JetBrains Mono, monospace",
            fontWeight: tab === t ? 700 : 400,
            borderBottom: tab === t ? `2px solid ${accentColor}` : "2px solid transparent",
            transition: "all 0.2s", textTransform: "uppercase", letterSpacing: 1,
          }}>
            {t === "code" ? "💻 Code" : "📤 Output"}
          </button>
        ))}

        {runCmd && (
          <div style={{
            marginLeft: "auto",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20, padding: "3px 12px",
            fontSize: 11, color: "#6b7280",
            fontFamily: "JetBrains Mono, monospace",
          }}>
            <span style={{ color: "#4b5563" }}>$ </span>
            <span style={{ color: accentColor }}>{runCmd}</span>
          </div>
        )}

        <button onClick={copy} style={{
          marginLeft: runCmd ? 8 : "auto",
          background: copied ? "rgba(16,185,129,0.1)" : "transparent",
          border: `1px solid ${copied ? "#10b981" : "rgba(255,255,255,0.1)"}`,
          borderRadius: 6, color: copied ? "#10b981" : "#4b5563",
          padding: "4px 12px", cursor: "pointer",
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          transition: "all 0.25s",
        }}>
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>

      {/* ── Code area ── */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "auto", maxHeight: 360 }}>
        {tab === "code" ? (
          <pre style={{
            margin: 0, padding: "20px 0",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: 13, lineHeight: 1.8, color: "#e2e8f0",
          }}>
            {code.split("\n").map((line, i) => (
              <div key={i} style={{
                display: "flex",
                paddingRight: 24,
                // Highlight current line on hover
              }}>
                {/* Line number gutter */}
                <span style={{
                  color: "#2d3748", userSelect: "none",
                  minWidth: 42, textAlign: "right",
                  paddingRight: 20, fontSize: 11,
                  borderRight: "1px solid rgba(255,255,255,0.04)",
                  marginRight: 20, flexShrink: 0,
                  lineHeight: 1.8,
                }}>
                  {i + 1}
                </span>
                {/* Highlighted tokens */}
                <span style={{ flex: 1 }}>
                  <HighlightedLine line={line} />
                </span>
              </div>
            ))}
          </pre>
        ) : (
          <pre style={{
            margin: 0, padding: "20px 24px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13, lineHeight: 1.8,
          }}>
            {output.split("\n").map((line, i) => {
              const isComment = line.trim().startsWith("#") || line.trim().startsWith("//");
              const isArrow   = line.trim().startsWith("→");
              const isCmd     = line.includes("http://") || line.includes("GET ") || line.includes("POST ") || line.includes("PUT ") || line.includes("DELETE ");
              const color = isComment ? "#4b5563"
                          : isArrow   ? "#86efac"
                          : isCmd     ? "#60a5fa"
                          : "#10b981";
              return (
                <div key={i} style={{ color, minHeight: line === "" ? "1.8em" : undefined }}>
                  {line || " "}
                </div>
              );
            })}
          </pre>
        )}
      </div>
    </div>
  );
}

// ── Slide Components ─────────────────────────────────────────────────────────

function TitleSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", position: "relative" }}>
      {/* Animated background grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(245,158,11,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.05) 1px, transparent 1px)`, backgroundSize: "40px 40px", animation: "gridMove 20s linear infinite" }} />

      {/* Glowing orbs */}
      <div style={{ position: "absolute", top: "20%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)", animation: "pulse 4s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "15%", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)", animation: "pulse 4s ease-in-out infinite 2s" }} />

      <div style={{ position: "relative", zIndex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
        {/* Node logo-ish badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 40, padding: "6px 20px", marginBottom: 32, fontSize: 13, color: "#10b981", fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
          INTERACTIVE COURSE
        </div>

        <div style={{ fontSize: "clamp(64px, 10vw, 120px)", fontFamily: "'Syne', sans-serif", fontWeight: 900, letterSpacing: "-4px", lineHeight: 1, color: "#fff", marginBottom: 8 }}>
          {slide.title}
        </div>
        <div style={{ fontSize: "clamp(24px, 4vw, 48px)", fontFamily: "'Syne', sans-serif", fontWeight: 700, color: slide.accent, marginBottom: 16, letterSpacing: -1 }}>
          {slide.subtitle}
        </div>
        <div style={{ fontSize: 18, color: "#9ca3af", fontFamily: "JetBrains Mono, monospace", marginBottom: 48 }}>
          {slide.tagline}
        </div>

        {/* Code snippet teaser */}
        <div style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "20px 28px", fontFamily: "JetBrains Mono, monospace", fontSize: 14, textAlign: "left", display: "inline-block" }}>
          <div style={{ color: "#6b7280", marginBottom: 8 }}>// Your journey starts here</div>
          <div>
            <span style={{ color: "#f472b6" }}>const</span>
            <span style={{ color: "#fff" }}> express </span>
            <span style={{ color: "#f472b6" }}>=</span>
            <span style={{ color: "#a3e635" }}> require</span>
            <span style={{ color: "#fff" }}>(</span>
            <span style={{ color: "#a3e635" }}>'express'</span>
            <span style={{ color: "#fff" }}>);</span>
          </div>
          <div>
            <span style={{ color: "#f472b6" }}>const</span>
            <span style={{ color: "#fff" }}> app </span>
            <span style={{ color: "#f472b6" }}>=</span>
            <span style={{ color: "#60a5fa" }}> express</span>
            <span style={{ color: "#fff" }}>();</span>
          </div>
          <div style={{ marginTop: 8, color: "#6b7280" }}>// 🚀 Let's build something awesome!</div>
        </div>

        <div style={{ marginTop: 40, color: "#4b5563", fontSize: 13, fontFamily: "JetBrains Mono, monospace" }}>
          Press → or Space to navigate
        </div>
      </div>
    </div>
  );
}

function AnalogySlide({ slide }) {
  const [visible, setVisible] = useState(false);
  const [activePoint, setActivePoint] = useState(null);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 24px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "center" }}>
        {/* Analogy box */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 28 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{slide.analogy.icon}</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 20 }}>{slide.analogy.title}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {slide.analogy.points.map((p, i) => (
              <div
                key={i}
                onMouseEnter={() => setActivePoint(i)}
                onMouseLeave={() => setActivePoint(null)}
                style={{
                  display: "flex", alignItems: "flex-start", gap: 12, padding: 12, borderRadius: 10,
                  background: activePoint === i ? `${slide.accent}15` : "rgba(255,255,255,0.02)",
                  border: `1px solid ${activePoint === i ? slide.accent + "40" : "rgba(255,255,255,0.05)"}`,
                  cursor: "default", transition: "all 0.2s",
                }}
              >
                <span style={{ fontSize: 22 }}>{p.icon}</span>
                <div>
                  <div style={{ color: slide.accent, fontWeight: 700, fontSize: 13, fontFamily: "JetBrains Mono, monospace" }}>{p.label}</div>
                  <div style={{ color: "#9ca3af", fontSize: 13, marginTop: 2 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div>
          <div style={{ background: `linear-gradient(135deg, ${slide.accent}20, transparent)`, border: `1px solid ${slide.accent}30`, borderRadius: 16, padding: 28, marginBottom: 20 }}>
            <div style={{ fontSize: 13, color: slide.accent, fontFamily: "JetBrains Mono, monospace", fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>💡 KEY INSIGHT</div>
            <p style={{ color: "#e2e8f0", fontSize: 16, lineHeight: 1.7, margin: 0 }}>{slide.explanation}</p>
          </div>
          <div style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "14px 18px", fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#10b981" }}>
            <span style={{ color: "#6b7280" }}>$ </span>node --version<br />
            <span style={{ color: "#6b7280" }}>$ </span>npm --version
          </div>
        </div>
      </div>
    </div>
  );
}

function CompareSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 28px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 24, alignItems: "center" }}>
        {[slide.left, slide.right].map((side, idx) => (
          <>
            {idx === 1 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ width: 1, flex: 1, background: "rgba(255,255,255,0.08)" }} />
                <div style={{ fontFamily: "JetBrains Mono, monospace", color: "#4b5563", fontSize: 12, transform: "rotate(0deg)", padding: "8px 0" }}>VS</div>
                <div style={{ width: 1, flex: 1, background: "rgba(255,255,255,0.08)" }} />
              </div>
            )}
            <div
              key={idx}
              style={{
                background: `linear-gradient(160deg, ${side.color}12, rgba(0,0,0,0) 60%)`,
                border: `1px solid ${side.color}30`,
                borderRadius: 16, padding: 28, height: "100%",
                transform: visible ? "translateY(0)" : `translateY(${idx === 0 ? -20 : 20}px)`,
                transition: `all 0.6s ease ${idx * 0.15}s`,
                opacity: visible ? 1 : 0,
              }}
            >
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: side.color, marginBottom: 20 }}>{side.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {side.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#e2e8f0", fontSize: 15 }}>
                    <span style={{ color: side.color, fontSize: 10, marginTop: 6, flexShrink: 0 }}>◆</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </>
        ))}
      </div>

      <div style={{ marginTop: 20, textAlign: "center", background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "14px 24px", border: "1px solid rgba(255,255,255,0.06)" }}>
        <span style={{ color: "#d1d5db", fontSize: 15 }}>{slide.footer}</span>
      </div>
    </div>
  );
}

function EventLoopSlide({ slide }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % slide.steps.length), 1400);
    return () => clearInterval(t);
  }, [slide.steps.length]);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 20px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center" }}>
        {/* Visual cycle */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 280 }}>
          {/* Circle track */}
          <div style={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", border: "2px dashed rgba(245,158,11,0.2)" }} />

          {/* Center */}
          <div style={{ position: "absolute", width: 80, height: 80, borderRadius: "50%", background: "rgba(245,158,11,0.1)", border: "2px solid rgba(245,158,11,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
            🔄
          </div>
          <div style={{ position: "absolute", bottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#6b7280", letterSpacing: 1 }}>EVENT LOOP</div>

          {/* Steps around circle */}
          {slide.steps.map((s, i) => {
            const angle = (i / slide.steps.length) * 2 * Math.PI - Math.PI / 2;
            const x = Math.cos(angle) * 110;
            const y = Math.sin(angle) * 110;
            const isActive = i === step;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  width: 60, height: 60, borderRadius: "50%",
                  background: isActive ? s.color : "rgba(255,255,255,0.05)",
                  border: `2px solid ${isActive ? s.color : "rgba(255,255,255,0.1)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22,
                  transition: "all 0.4s ease",
                  boxShadow: isActive ? `0 0 20px ${s.color}60` : "none",
                  zIndex: 2,
                }}
              >
                {s.icon}
              </div>
            );
          })}
        </div>

        {/* Steps list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: `${slide.accent}15`, border: `1px solid ${slide.accent}30`, borderRadius: 12, padding: 16, marginBottom: 8 }}>
            <div style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.6 }}>☕ {slide.analogy}</div>
          </div>
          {slide.steps.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 10,
                background: step === i ? `${s.color}15` : "rgba(255,255,255,0.02)",
                border: `1px solid ${step === i ? s.color + "40" : "rgba(255,255,255,0.05)"}`,
                transition: "all 0.4s ease",
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: step === i ? s.color : "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "all 0.4s", flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <div style={{ color: step === i ? "#fff" : "#6b7280", fontWeight: 600, fontSize: 14, transition: "all 0.3s" }}>{s.label}</div>
              </div>
              {step === i && <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: s.color, animation: "pulse 1s ease-in-out infinite" }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NpmSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 16px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ background: `${slide.accent}12`, border: `1px solid ${slide.accent}25`, borderRadius: 12, padding: "14px 20px", marginBottom: 24, fontSize: 14, color: "#d1d5db" }}>
        📦 {slide.analogy}
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {slide.commands.map((c, i) => (
          <div
            key={i}
            style={{
              background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 20,
              opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(15px)",
              transition: `all 0.5s ease ${i * 0.1}s`,
            }}
          >
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, marginBottom: 10 }}>
              <span style={{ color: "#4b5563" }}>$ </span>
              <span style={{ color: "#f59e0b" }}>{c.cmd}</span>
            </div>
            <div style={{ color: "#6b7280", fontSize: 13 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 10, padding: "12px 18px", fontSize: 13, color: "#9ca3af" }}>
        💡 {slide.tip}
      </div>
    </div>
  );
}

function CodeSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "28px 40px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
        {slide.methodColor && (
          <div style={{ background: `${slide.methodColor}20`, border: `1px solid ${slide.methodColor}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.methodColor, fontFamily: "JetBrains Mono, monospace", letterSpacing: 1, fontWeight: 700 }}>
            {slide.runCmd}
          </div>
        )}
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(22px, 3.5vw, 36px)", fontWeight: 900, color: "#fff", margin: "0 0 8px", letterSpacing: -0.5 }}>{slide.title}</h2>
      <p style={{ color: "#9ca3af", margin: "0 0 16px", fontSize: 14 }}>{slide.description}</p>
      <div style={{ flex: 1 }}>
        <CodeBlock code={slide.code} output={slide.output} runCmd={slide.runCmd} methodColor={slide.methodColor || slide.accent} />
      </div>
    </div>
  );
}

function SetupSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % slide.steps.length), 2000);
    return () => clearInterval(t);
  }, [slide.steps.length]);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 24px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {slide.steps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex", gap: 20, alignItems: "flex-start", padding: "16px 20px", borderRadius: 12,
              background: active === i ? "rgba(129,140,248,0.08)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${active === i ? "#818cf840" : "rgba(255,255,255,0.05)"}`,
              transition: "all 0.4s ease", cursor: "default",
            }}
            onMouseEnter={() => setActive(i)}
          >
            <div style={{ width: 36, height: 36, borderRadius: 8, background: active === i ? slide.accent : "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 700, color: active === i ? "#000" : "#6b7280", transition: "all 0.3s", flexShrink: 0 }}>
              {s.num}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{s.title}</div>
              <div style={{ background: "#0d1117", borderRadius: 8, padding: "8px 14px", fontFamily: "JetBrains Mono, monospace", fontSize: 12 }}>
                {s.code.split("\n").map((line, j) => (
                  <div key={j} style={{ color: line.startsWith("//") ? "#6b7280" : line.startsWith('"') ? "#a3e635" : "#f59e0b" }}>{line}</div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CrudSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(null);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 8px", letterSpacing: -1 }}>{slide.title}</h2>
      <p style={{ color: "#9ca3af", fontSize: 15, margin: "0 0 28px" }}>{slide.subtitle}</p>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, alignItems: "stretch" }}>
        {slide.items.map((item, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? `${item.color}15` : "rgba(255,255,255,0.02)",
              border: `2px solid ${hovered === i ? item.color : "rgba(255,255,255,0.06)"}`,
              borderRadius: 16, padding: 24,
              display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
              cursor: "default", transition: "all 0.3s ease",
              transform: visible ? "translateY(0)" : "translateY(20px)",
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 0.1}s`,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>{item.icon}</div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 900, fontSize: 20, color: item.color, marginBottom: 4 }}>{item.method}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>{item.crud}</div>
            <div style={{ color: "#9ca3af", fontSize: 13, flex: 1, lineHeight: 1.5 }}>{item.desc}</div>
            <div style={{ marginTop: 16, background: "#0d1117", borderRadius: 8, padding: "8px 12px", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: item.color, width: "100%", wordBreak: "break-all" }}>{item.example}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiddlewareSlide({ slide }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % slide.flow.length), 1200);
    return () => clearInterval(t);
  }, [slide.flow.length]);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "28px 40px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(22px, 3.5vw, 38px)", fontWeight: 900, color: "#fff", margin: "0 0 12px", letterSpacing: -0.5 }}>{slide.title}</h2>
      <p style={{ color: "#9ca3af", fontSize: 14, margin: "0 0 20px" }}>{slide.analogy}</p>

      {/* Flow visualization */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, overflowX: "auto", padding: "8px 0" }}>
        {slide.flow.map((f, i) => (
          <>
            <div
              key={`node-${i}`}
              style={{
                flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                padding: "12px 16px", borderRadius: 12,
                background: step === i ? `${f.color}20` : "rgba(255,255,255,0.03)",
                border: `2px solid ${step === i ? f.color : "rgba(255,255,255,0.06)"}`,
                transition: "all 0.4s ease",
                boxShadow: step === i ? `0 0 16px ${f.color}40` : "none",
                minWidth: 80,
              }}
            >
              <span style={{ fontSize: 24 }}>{f.icon}</span>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: step === i ? f.color : "#6b7280", textAlign: "center", fontWeight: 700, letterSpacing: 0.5 }}>{f.label}</span>
              {f.desc && <span style={{ fontSize: 10, color: "#4b5563", textAlign: "center", maxWidth: 70 }}>{f.desc}</span>}
            </div>
            {i < slide.flow.length - 1 && (
              <div key={`arrow-${i}`} style={{ color: step > i ? "#10b981" : "#374151", fontSize: 18, flexShrink: 0, transition: "color 0.4s" }}>→</div>
            )}
          </>
        ))}
      </div>

      {/* Code */}
      <div style={{ flex: 1 }}>
        <CodeBlock code={slide.code} output={`[2024-01-15T10:30:00Z] GET /books\n[2024-01-15T10:30:01Z] POST /books\n// next() passes control to the next middleware`} runCmd="app.use(middleware)" methodColor={slide.accent} />
      </div>
    </div>
  );
}

function FullAppSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 6px", letterSpacing: -1 }}>{slide.title}</h2>
      <p style={{ color: "#9ca3af", fontSize: 14, margin: "0 0 24px" }}>{slide.subtitle}</p>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Routes table */}
        <div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#6b7280", marginBottom: 12, letterSpacing: 1 }}>API ENDPOINTS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {slide.routes.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-20px)", transition: `all 0.5s ease ${i * 0.08}s` }}>
                <div style={{ background: `${r.color}20`, color: r.color, border: `1px solid ${r.color}30`, borderRadius: 6, padding: "3px 10px", fontFamily: "JetBrains Mono, monospace", fontSize: 11, fontWeight: 900, minWidth: 60, textAlign: "center" }}>{r.method}</div>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#e2e8f0", flex: 1 }}>{r.path}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* File structure */}
        <div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#6b7280", marginBottom: 12, letterSpacing: 1 }}>PROJECT STRUCTURE</div>
          <div style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 20, fontFamily: "JetBrains Mono, monospace", fontSize: 13, lineHeight: 1.8, color: "#9ca3af", marginBottom: 16 }}>
            {slide.structure.split("\n").map((line, i) => (
              <div key={i} style={{ color: line.includes("index.js") ? "#10b981" : line.includes("package") ? "#f59e0b" : "#6b7280" }}>{line}</div>
            ))}
          </div>
          <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 12, padding: 16, fontSize: 13, color: "#d1d5db", lineHeight: 1.6 }}>
            🎉 You now have a <strong style={{ color: "#f59e0b" }}>fully functional REST API</strong> with all CRUD operations! Add a real database next to make data persist.
          </div>
        </div>
      </div>
    </div>
  );
}

function TestingSlide({ slide }) {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(0);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11, color: slide.accent, fontFamily: "JetBrains Mono, monospace", letterSpacing: 2 }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 24px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {slide.tools.map((tool, i) => (
            <div
              key={i}
              onClick={() => setSelected(i)}
              style={{
                padding: 20, borderRadius: 14,
                background: selected === i ? `${tool.color}15` : "rgba(255,255,255,0.02)",
                border: `2px solid ${selected === i ? tool.color : "rgba(255,255,255,0.06)"}`,
                cursor: "pointer", transition: "all 0.3s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 28 }}>{tool.icon}</span>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>{tool.name}</div>
                  {tool.recommended && <div style={{ fontSize: 10, color: tool.color, fontFamily: "JetBrains Mono, monospace", fontWeight: 700, letterSpacing: 1 }}>★ RECOMMENDED</div>}
                </div>
              </div>
              <div style={{ color: "#9ca3af", fontSize: 13 }}>{tool.desc}</div>
            </div>
          ))}
        </div>

        <div>
          {slide.tools[selected].code ? (
            <CodeBlock
              code={slide.tools[selected].code}
              output={`{"id":3,"title":"Node.js in Action","author":"Harter"}`}
              runCmd="curl"
              methodColor={slide.tools[selected].color}
            />
          ) : (
            <div style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>{slide.tools[selected].icon}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#fff", marginBottom: 8 }}>{slide.tools[selected].name}</div>
              <div style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                {selected === 0 ? "Install from VS Code Extensions marketplace. Create a new request, pick GET/POST/etc., type your URL, add body JSON, hit Send!" : "Download at postman.com. Create a Collection for your API routes, test and document everything in one place!"}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["GET", "POST", "PUT", "DELETE"].map((m, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "6px 12px", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: ["#3b82f6","#10b981","#f59e0b","#ef4444"][i], fontWeight: 700 }}>{m}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SummarySlide({ slide }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "32px 48px", opacity: visible ? 1 : 0, transition: "all 0.6s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ background: `${slide.accent}20`, border: `1px solid ${slide.accent}40`, borderRadius: 6, padding: "4px 12px", fontSize: 13, color: slide.accent, fontFamily: "JetBrains Mono, monospace" }}>{slide.badge}</div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "0 0 24px", letterSpacing: -1 }}>{slide.title}</h2>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6b7280", letterSpacing: 2, marginBottom: 14 }}>✅ COVERED TODAY</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {slide.learned.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: 10, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-15px)", transition: `all 0.5s ease ${i * 0.08}s` }}>
                <span style={{ fontSize: 22 }}>{item.icon}</span>
                <span style={{ color: "#e2e8f0", fontSize: 14 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6b7280", letterSpacing: 2, marginBottom: 14 }}>🚀 WHAT'S NEXT</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {slide.next.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 10, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(15px)", transition: `all 0.5s ease ${i * 0.08 + 0.3}s` }}>
                <span style={{ color: slide.accent, fontSize: 16, flexShrink: 0 }}>→</span>
                <span style={{ color: "#d1d5db", fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, background: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(16,185,129,0.1))", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 12, padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🏆</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff", marginBottom: 6 }}>You built your first API!</div>
            <div style={{ color: "#9ca3af", fontSize: 13 }}>Share your project & keep building 🚀</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function NodeSlideshow() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [animating, setAnimating] = useState(false);
  const total = SLIDES.length;

  const go = useCallback((delta) => {
    if (animating) return;
    const next = current + delta;
    if (next < 0 || next >= total) return;
    setDirection(delta);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(next);
      setAnimating(false);
    }, 250);
  }, [current, total, animating]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  const slide = SLIDES[current];

  const renderSlide = () => {
    switch (slide.type) {
      case "title": return <TitleSlide slide={slide} />;
      case "analogy": return <AnalogySlide slide={slide} />;
      case "compare": return <CompareSlide slide={slide} />;
      case "eventloop": return <EventLoopSlide slide={slide} />;
      case "npm": return <NpmSlide slide={slide} />;
      case "code": return <CodeSlide slide={slide} />;
      case "setup": return <SetupSlide slide={slide} />;
      case "crud": return <CrudSlide slide={slide} />;
      case "middleware": return <MiddlewareSlide slide={slide} />;
      case "fullapp": return <FullAppSlide slide={slide} />;
      case "testing": return <TestingSlide slide={slide} />;
      case "summary": return <SummarySlide slide={slide} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=JetBrains+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080b10; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 2px; }
        @keyframes pulse { 0%,100% { opacity:1; transform: scale(1); } 50% { opacity:0.6; transform: scale(0.95); } }
        @keyframes gridMove { 0% { backgroundPosition: 0 0; } 100% { backgroundPosition: 40px 40px; } }
        @keyframes slideInRight { from { transform: translateX(40px); opacity:0; } to { transform: translateX(0); opacity:1; } }
        @keyframes slideInLeft { from { transform: translateX(-40px); opacity:0; } to { transform: translateX(0); opacity:1; } }
      `}</style>

      <div style={{ width: "100vw", height: "100vh", background: "#080b10", display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Progress bar */}
        <div style={{ height: 2, background: "rgba(255,255,255,0.05)" }}>
          <div style={{ height: "100%", background: `linear-gradient(90deg, ${slide.accent || "#f59e0b"}, ${slide.accent || "#f59e0b"}80)`, width: `${((current + 1) / total) * 100}%`, transition: "width 0.4s ease, background 0.4s ease" }} />
        </div>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 32px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14, color: "#fff" }}>Node.js</span>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#4b5563" }}>/ Express / CRUD API</span>
          </div>

          {/* Slide dots */}
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                style={{
                  width: i === current ? 20 : 6,
                  height: 6, borderRadius: 3,
                  background: i === current ? (slide.accent || "#f59e0b") : i < current ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.06)",
                  border: "none", cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#4b5563" }}>
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            animation: animating ? `${direction > 0 ? "slideInRight" : "slideInLeft"} 0.25s ease` : "none",
          }}
          key={current}
        >
          {renderSlide()}
        </div>

        {/* Footer nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "12px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <button
            onClick={() => go(-1)}
            disabled={current === 0}
            style={{
              background: current === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8, padding: "8px 20px",
              color: current === 0 ? "#374151" : "#9ca3af",
              cursor: current === 0 ? "not-allowed" : "pointer",
              fontFamily: "JetBrains Mono, monospace", fontSize: 13,
              transition: "all 0.2s",
            }}
          >
            ← Prev
          </button>

          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#374151", padding: "0 12px" }}>
            ← → or Space to navigate
          </div>

          <button
            onClick={() => go(1)}
            disabled={current === total - 1}
            style={{
              background: current === total - 1 ? "rgba(255,255,255,0.03)" : `${slide.accent || "#f59e0b"}20`,
              border: `1px solid ${current === total - 1 ? "rgba(255,255,255,0.08)" : (slide.accent || "#f59e0b") + "40"}`,
              borderRadius: 8, padding: "8px 20px",
              color: current === total - 1 ? "#374151" : (slide.accent || "#f59e0b"),
              cursor: current === total - 1 ? "not-allowed" : "pointer",
              fontFamily: "JetBrains Mono, monospace", fontSize: 13,
              transition: "all 0.2s",
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </>
  );
}
