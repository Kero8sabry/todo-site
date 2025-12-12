# API Server Setup

## Running the API Server

The API server runs on **port 3000** separately from the Angular app (which runs on port 4200).

### Important: API Server is Required

⚠️ **You MUST start the API server before running the Angular app**, otherwise the app will not be able to fetch tasks.

### Start the API Server

```bash
npm run api
```

The API server will start on `http://localhost:3000`

### Health Check

Visit `http://localhost:3000/health` to check if the API is running.

### API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Running Both Servers

1. **Terminal 1** - Start API server (REQUIRED):
   ```bash
   npm run api
   ```
   You should see: `🚀 API Server running on http://localhost:3000`

2. **Terminal 2** - Start Angular app:
   ```bash
   npm start
   ```

### How It Works

- Angular app runs on `http://localhost:4200`
- API server runs on `http://localhost:3000`
- Angular uses a proxy configuration (`proxy.conf.json`) to forward `/api/*` requests to the API server
- All API calls from the Angular app go through the proxy to port 3000

### Troubleshooting

If you see errors about API not being available:
1. Make sure the API server is running (`npm run api`)
2. Check that port 3000 is not being used by another application
3. Verify the API health at `http://localhost:3000/health`

