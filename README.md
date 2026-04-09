# Task Manager
### 🛠 Tech Stack
#### Frontend
  - React.js
  - CSS
#### Backend
  - Node.js
  - Express.js
  - Prisma ORM
#### Database
  - Supabase

### ⚙️ Project Setup </h3>

##### 1. Clone the repository

```bash
git clone https://github.com/pavan-rajulapati/task-manager.git
cd task-manager
```

##### 2. Setup Backend

```bash
cd backend
npm install
```
  DATABASE_URL="your_supabase_postgresql_connection_string"

  - Sync the database:

```bash
npx prisma migrate dev --name init
npx prisma generate
```
- Start the server: ```npm start```

##### 3. Setup Frontend
  - Navigate to the frontend folder: ```bash cd ../frontend ```
  - Install dependencies:  ```npm install```
  - Start the React app:  ``` npm start```

## Image preview

![preview image](./frontend/public/assets/preview.png) 

## Assumptions & Trade-offs

- **Assumption:** The application is intended for local use or a single user demo
- **Trade-off:** Used **Prisma** instead of raw SQL.
- **Trade-off:** Implemented **client-side filtering** for task statuses to provide an instant UI response, assuming the task list remains under a few hundred items.

