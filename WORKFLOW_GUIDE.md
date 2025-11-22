# Workflow System - Testing & Usage Guide

## 🎯 What Was Implemented

### 1. **Database Schema** ✅
- Added `Workflow`, `WorkflowExecution`, `Integration`, and `Connector` models
- All models properly linked to User with cascading deletes
- Generated Prisma client successfully

### 2. **Backend API (NestJS)** ✅
- **ConnectorsModule** with full CRUD operations
- **Caching** enabled using Redis/CacheModule
- Endpoints:
  - `GET /connectors` - List all connectors
  - `POST /connectors` - Create new connector
  - `GET /connectors/:id` - Get specific connector
  - `PATCH /connectors/:id` - Update connector
  - `DELETE /connectors/:id` - Delete connector

### 3. **Frontend (Next.js)** ✅
- **Workflow Builder** using `@xyflow/react` (React Flow)
  - Drag-and-drop node-based editor
  - Custom node components with modern styling
  - Connection handling between nodes
  - Configuration dialog for each node
  
- **Dynamic Connector System**
  - Fetches connectors from backend API
  - Merges built-in + custom connectors
  - Real-time loading indicator
  - Supports Sources, Actions, and Transforms

- **Connector Builder** at `/dashboard/connectors/new`
  - Create custom connectors via UI
  - Dynamic parameter configuration
  - API endpoint configuration

- **Modern UI/UX**
  - Glassmorphism effects
  - Smooth animations
  - Dark mode support
  - Responsive design

### 4. **Navigation** ✅
- Updated sidebar with:
  - Workflows → `/dashboard/workflows`
  - Connectors → `/dashboard/connectors/new`

---

## 🧪 Testing the Backend API

### Option 1: Using the Test Script

```bash
# Make sure the API server is running on port 4000
cd /Users/arunkumar/my-saas-apps/billiq-ai

# Run the test script
./test-api.sh
```

### Option 2: Manual Testing with cURL

```bash
# 1. List all connectors
curl http://localhost:4000/connectors

# 2. Create a connector
curl -X POST http://localhost:4000/connectors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Custom Slack Bot",
    "description": "Send messages to Slack",
    "type": "ACTION",
    "params": [
      {"name": "webhook", "label": "Webhook URL", "type": "string", "required": true}
    ]
  }'

# 3. Get connector by ID
curl http://localhost:4000/connectors/{connector-id}

# 4. Update connector
curl -X PATCH http://localhost:4000/connectors/{connector-id} \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'

# 5. Delete connector
curl -X DELETE http://localhost:4000/connectors/{connector-id}
```

---

## 🚀 Running the Application

### Start Backend API
```bash
cd /Users/arunkumar/my-saas-apps/billiq-ai
pnpm dev:api
# API will run on http://localhost:4000
```

### Start Frontend
```bash
cd /Users/arunkumar/my-saas-apps/billiq-ai
pnpm dev:web
# Frontend will run on http://localhost:3000
```

### Run Database Migration (if needed)
```bash
pnpm db:push
```

---

## 📍 Key URLs

- **Workflows List**: http://localhost:3000/dashboard/workflows
- **Create Workflow**: http://localhost:3000/dashboard/workflows/new
- **Workflow Editor**: http://localhost:3000/dashboard/workflows/{workflowId}
- **Create Connector**: http://localhost:3000/dashboard/connectors/new
- **API Health**: http://localhost:4000/health
- **API Connectors**: http://localhost:4000/connectors

---

## 🎨 Modern Design Features

### UI Components
- **Workflow Builder**: Full-screen canvas with drag-and-drop
- **Custom Nodes**: Color-coded by type (Blue=Source, Green=Action, Orange=Transform)
- **Sidebar**: Categorized connectors with search capability
- **Configuration Dialog**: Dynamic form based on connector parameters

### Styling
- Tailwind CSS with custom design tokens
- Shadcn/ui components
- Smooth transitions and hover effects
- Glassmorphism and gradients
- Dark mode support

---

## 🔧 Next.js Best Practices Used

1. **Server Components** - Default for better performance
2. **Client Components** - Only where needed (`"use client"`)
3. **API Routes** - RESTful design
4. **Environment Variables** - `NEXT_PUBLIC_API_URL`
5. **TypeScript** - Full type safety
6. **Error Boundaries** - Graceful error handling
7. **Loading States** - Skeleton loaders and spinners
8. **Optimistic Updates** - Immediate UI feedback

---

## 🐛 Known Issues & Fixes

### Issue: Prisma Client Not Recognizing `connector` Property
**Fix**: Run `pnpm db:generate` to regenerate Prisma client after schema changes.

### Issue: API Connection Failed
**Fix**: Ensure `NEXT_PUBLIC_API_URL=http://localhost:4000` is set in `.env.local`

### Issue: CORS Errors
**Fix**: Backend should have CORS enabled for `http://localhost:3000`

---

## 📦 Dependencies Added

- `@xyflow/react` - Workflow builder
- `langchain` - AI workflow execution (planned)
- `@langchain/core`, `@langchain/openai`, `@langchain/langgraph` - LangChain integration

---

## 🔄 Data Flow

```
User Action → Frontend (Next.js)
              ↓
         API Call (fetch)
              ↓
      Backend (NestJS) → Cache Check (Redis)
              ↓
         Database (PostgreSQL via Prisma)
              ↓
         Response → Frontend → UI Update
```

---

## 📝 Example: Creating a Workflow

1. Navigate to `/dashboard/workflows`
2. Click "Create Workflow"
3. Click "Start Building"
4. Drag "X (Twitter)" from sidebar to canvas
5. Drag "WhatsApp" from sidebar to canvas
6. Connect Twitter → WhatsApp
7. Click on Twitter node → Configure search query
8. Click on WhatsApp node → Configure phone number
9. Click "Save"

---

## 🎯 Future Enhancements

- [ ] LangChain execution engine
- [ ] Workflow templates
- [ ] Real-time execution logs
- [ ] Workflow scheduling
- [ ] OAuth integration for connectors
- [ ] Workflow marketplace

---

## 📞 Support

If you encounter issues:
1. Check console logs (browser & server)
2. Verify API is running: `curl http://localhost:4000/health`
3. Check database connection
4. Regenerate Prisma client: `pnpm db:generate`
