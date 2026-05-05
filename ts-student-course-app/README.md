# Student Course Management System — TypeScript

A full-stack Node.js/Express application rebuilt in TypeScript with Sequelize ORM and EJS templating.

## Project Structure

```
src/
├── app.ts                         # Entry point
├── util/
│   └── database.ts                # Sequelize connection
├── models/
│   ├── student.ts                 # Student model
│   ├── course.ts                  # Course model
│   └── studentCourse.ts          # Junction table model
├── controllers/
│   ├── studentController.ts
│   └── courseController.ts
└── routes/
    ├── studentRoutes.ts
    └── courseRoutes.ts

views/                             # EJS templates (unchanged from original)
├── layout/
│   ├── header.ejs                 # ✅ Bug fixed: added missing </nav> tag
│   └── footer.ejs
├── index.ejs
├── 404.ejs
├── error.ejs
├── students/
│   ├── list.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── detail.ejs
└── courses/
    ├── list.ejs
    ├── add.ejs
    ├── edit.ejs
    ├── detail.ejs
    └── enroll.ejs

public/css/
└── style.css
```

## Bug Fixed: `views/layout/header.ejs`

The original file was missing the closing `</nav>` tag after the nav links. This caused the entire page body to render **inside** the `<nav>` element, breaking layout and styles.

**Before (broken):**
```html
<nav>
    <div class="nav-container">
        ...
        <ul class="nav-links">...</ul>
    </div>
</nav>   <!-- ← THIS WAS MISSING -->
```

**After (fixed):** `</nav>` added after `</div>` (nav-container).

## Setup

### Prerequisites
- Node.js 18+
- MySQL running locally
- Create database: `CREATE DATABASE student_course_db;`

### Install & Run

```bash
npm install

# Development (auto-reload)
npm run dev

# Production build
npm run build
npm start
```

Server starts at **http://localhost:3000**

## TypeScript Changes from JavaScript Version

| Area | Change |
|---|---|
| Models | `Model<Attrs, CreationAttrs>` generics for type safety |
| Controllers | `Request`, `Response`, `NextFunction` typed parameters |
| Routes | `Router` from express, named exports for controllers |
| Database | `Sequelize` class imported and typed |
| app.ts | Path resolution updated for `src/` → `dist/` build output |

## Environment Variables (optional)

Create a `.env` file to override defaults:
```
DB_NAME=student_course_db
DB_USER=root
DB_PASS=
DB_HOST=localhost
PORT=3000
```
