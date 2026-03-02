# Transaction Risk Monitor — Frontend

A single-page React application for monitoring, reviewing, and importing financial transaction data with risk flagging.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 + Vite | UI framework and build tooling |
| TypeScript | Type safety across components and API layer |
| TanStack Query v5 | Server state management, caching, and pagination |
| React Router v7 | Client-side routing |
| shadcn/ui + Radix UI | Accessible UI component primitives |
| Tailwind CSS v3 | Utility-first styling |
| Lucide React | Icon library |
| Sonner | Toast notifications |

---

## Features

- **Dashboard Stats** — Live summary cards showing total, flagged, high-risk, and suspicious transaction counts
- **Transaction Table** — Paginated table with colour-coded rows for `HIGH_RISK` and `SUSPICIOUS` transactions
- **CSV Import** — Upload a `.csv` file to bulk-import transactions

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs at `http://localhost:5173` by default.

The backend API is expected at `http://localhost:3000/api/v1/transaction`. Update `src/services/transactionApi.ts` if your backend runs on a different port.

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── CsvUpload.tsx        # Page to upload CSV file
│   ├── DashboardStats.tsx   # Summary stat cards
│   ├── TransactionTable.tsx # Paginated transaction table
│   └── ui/                  # shadcn/ui primitives
├── hooks/
│   ├── useTransactions.ts   # Paginated transactions query
│   └── useDashboard.ts      # Dashboard stats query
├── services/
│   └── transactionApi.ts    # Fetch wrapper for all API calls
├── types/
│   └── transaction.ts       # Shared TypeScript interfaces
└── pages/
    └── Index.tsx            # Main page layout
```

---

## API Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/transaction?page=&perPage=` | Fetch paginated transactions |
| `GET` | `/api/v1/transaction/dashboard` | Fetch dashboard summary stats |
| `POST` | `/api/v1/transaction/import` | Import transactions from CSV |

---

## AI Usage Disclosure

AI assistance was used in the following limited and specific capacities:

**1. shadcn/ui and React version compatibility**
shadcn/ui components are built on top of Radix UI primitives, and compatibility between specific Radix packages, shadcn component versions, and React 19 is non-trivial. AI was used to quickly identify which combinations of package versions were stable together, saving time that would otherwise be spent reading through multiple changelogs and GitHub issues.

**2. Loading state UI pattern for CSV upload**
AI was used to suggest the standard shadcn/ui loading pattern as this is a UI convention specific to the shadcn/ui ecosystem.

**3. README drafting**
AI was used to structure and write this README for clarity and consistency.

All core implementation decisions were made independently, including the overall component architecture, the API service layer design, pagination logic, risk flag colour coding, and the decision to use TanStack Query for server state management.