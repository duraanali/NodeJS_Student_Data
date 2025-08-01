# Student Records System

A simple Node.js and Express.js application for teaching CRUD operations. This project demonstrates how to build a RESTful API with PostgreSQL database using Prisma ORM.

## Features

- **Create**: Add new student records
- **Read**: Retrieve student information (all students or by ID)
- **Update**: Modify existing student records
- **Delete**: Remove student records
- PostgreSQL database with Prisma ORM
- RESTful API design
- Error handling and validation

## Project Structure

```
student-records-system/
├── server.js              # Main server file
├── package.json           # Project dependencies
├── README.md             # Project documentation
├── .env                  # Environment variables (create this)
├── lib/
│   └── prisma.js        # Prisma client configuration
├── prisma/
│   └── schema.prisma    # Database schema
├── routes/
│   └── students.js      # Student routes with all logic
└── services/
    └── studentService.js # Business logic layer
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account (for database)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
touch .env
```

Add the following environment variables to your `.env` file:

```env
DATABASE_URL="postgresql://username:password@host:port/database"
```

### 3. Supabase Database Setup

#### Getting Your Supabase Database URL

1. **Sign up/Login to Supabase:**

   - Go to [supabase.com](https://supabase.com)
   - Create an account or sign in

2. **Create a New Project:**

   - Click "New Project"
   - Choose your organization
   - Enter project name (e.g., "student-records")
   - Set a database password
   - Choose a region close to you
   - Click "Create new project"

3. **Get Your Database URL:**

   - In your project dashboard, go to **Settings** → **Database**
   - Find the **Connection string** section
   - Copy the **URI** connection string
   - Replace `[YOUR-PASSWORD]` with your database password

4. **Update Your .env File:**
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

#### Example .env File:

```env
DATABASE_URL="postgresql://postgres:mypassword123@db.abcdefghijklmnop.supabase.co:5432/postgres"
```

### 4. Database Setup

#### Generate Prisma Client:

```bash
npm run db:generate
```

#### Push Schema to Database:

```bash
npm run db:push
```

#### (Optional) Create Migration:

```bash
npm run db:migrate
```

#### (Optional) Open Prisma Studio:

```bash
npm run db:studio
```

### 5. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

### 6. Access the API

- API: http://localhost:3000
- Test with Postman or cURL

## Database Schema

The application uses the following database schema:

```prisma
model Student {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  age       Int
  grade     String
  major     String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("students")
}
```

## API Endpoints

### Students

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| GET    | `/api/students`     | Get all students   |
| GET    | `/api/students/:id` | Get student by ID  |
| POST   | `/api/students`     | Create new student |
| PUT    | `/api/students/:id` | Update student     |
| DELETE | `/api/students/:id` | Delete student     |

### Request/Response Examples

#### Create Student (POST /api/students)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 20,
  "grade": "A",
  "major": "Computer Science"
}
```

#### Student Response

```json
{
  "id": "clx1234567890abcdef",
  "name": "John Doe",
  "email": "john@example.com",
  "age": 20,
  "grade": "A",
  "major": "Computer Science",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## Database Commands

| Command               | Description                       |
| --------------------- | --------------------------------- |
| `npm run db:generate` | Generate Prisma client            |
| `npm run db:push`     | Push schema changes to database   |
| `npm run db:migrate`  | Create and apply migrations       |
| `npm run db:studio`   | Open Prisma Studio (database GUI) |

## Learning Objectives

This project demonstrates:

1. **Express.js Setup**: Basic server configuration
2. **Middleware**: Body parsing, CORS, static files
3. **Routing**: Organizing routes in separate files
4. **Services**: Separating business logic
5. **Prisma ORM**: Database operations and schema management
6. **CRUD Operations**: Create, Read, Update, Delete
7. **Database Integration**: PostgreSQL with Prisma
8. **Error Handling**: Proper error responses
9. **Validation**: Input validation and sanitization
10. **RESTful Design**: Following REST conventions
11. **Environment Configuration**: Secure credential management

## Testing with Postman

### Setup Postman Collection

1. **Import the API endpoints:**

   - GET `http://localhost:3000/api/students` - Get all students
   - GET `http://localhost:3000/api/students/:id` - Get student by ID
   - POST `http://localhost:3000/api/students` - Create new student
   - PUT `http://localhost:3000/api/students/:id` - Update student
   - DELETE `http://localhost:3000/api/students/:id` - Delete student

2. **For POST/PUT requests:**
   - Set Content-Type header to `application/json`
   - Add request body in JSON format

### Example Postman Tests

#### Create Student

- **Method**: POST
- **URL**: `http://localhost:3000/api/students`
- **Headers**: `Content-Type: application/json`
- **Body**:

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 21,
  "grade": "B",
  "major": "Chemistry"
}
```

#### Update Student

- **Method**: PUT
- **URL**: `http://localhost:3000/api/students/clx1234567890abcdef`
- **Headers**: `Content-Type: application/json`
- **Body**:

```json
{
  "grade": "A-",
  "major": "Computer Science"
}
```

## Troubleshooting

### Common Issues

1. **Database Connection Error:**

   - Verify your `.env` file has the correct `DATABASE_URL`
   - Check that your Supabase database is active
   - Ensure your IP is allowed in Supabase settings

2. **Prisma Client Not Generated:**

   - Run `npm run db:generate`
   - Check that `@prisma/client` is installed

3. **Schema Changes Not Applied:**

   - Run `npm run db:push` to apply schema changes
   - Or use `npm run db:migrate` for versioned migrations

4. **Port Already in Use:**
   - Change the port in `server.js` or kill the existing process

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Prisma**: Database ORM
- **PostgreSQL**: Database (hosted on Supabase)
- **Body-parser**: Request body parsing
- **CORS**: Cross-origin resource sharing
- **Nodemon**: Development server with auto-restart

## Environment Variables

| Variable       | Description                  | Example                               |
| -------------- | ---------------------------- | ------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:port/db` |

## Security Notes

- Never commit your `.env` file to version control
- Keep your database credentials secure
- Use environment variables for all sensitive data
- Consider using Prisma Accelerate for production applications
