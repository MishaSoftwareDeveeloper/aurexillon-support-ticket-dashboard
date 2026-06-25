# Aurexillon - Support Ticket Dashboard

A Support Ticket Dashboard built as part of the Aurexillon technical assessment.

The project includes:

* ASP.NET Core Web API
* React + TypeScript frontend
* SQLite database
* Automated backend tests

## Features

* View all tickets
* Filter tickets by status and priority
* Create a new ticket
* View ticket details
* Update ticket status

---

## Tech Stack

### Backend

* .NET 8
* ASP.NET Core Web API
* Entity Framework Core
* SQLite
* FluentValidation
* log4net
* Swagger (OpenAPI)

### Frontend

* React 18
* TypeScript
* React Router
* Axios
* SCSS

---

## Run Instructions

### Backend

Open a terminal in:

```text
backend/Aurexillon.Api
```

Run:

```bash
dotnet run
```

The application will automatically:

* apply database migrations
* create the SQLite database if needed
* seed sample data when the database is empty

Swagger:

```text
http://localhost:5000/swagger
```

---

### Frontend

Open a terminal in:

```text
frontend
```

Install dependencies:

```bash
npm install
```

(Optional) Copy the environment file:

**Windows (PowerShell)**

```powershell
Copy-Item .env.example .env
```

**Linux / macOS**

```bash
cp .env.example .env
```

Run the application:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## Running Tests

Run all backend tests:

```bash
dotnet test
```

---

## Project Structure

```text
backend/
    Aurexillon.Api
    Aurexillon.Tests

frontend/

README.md
```

---

## API

| Method | Endpoint          | Description                      |
| ------ | ----------------- | -------------------------------- |
| GET    | /api/tickets      | Get all tickets                  |
| GET    | /api/tickets/{id} | Get ticket details               |
| POST   | /api/tickets      | Create a new ticket              |
| PATCH  | /api/tickets/{id} | Update ticket status or priority |

---

## Notes

* SQLite is used for simplicity and easy setup.
* Database migrations run automatically on application startup.
* Sample data is created automatically when the database is empty.
* Backend validation is implemented with FluentValidation.
* Backend tests can be executed using `dotnet test`.

---

If you have any questions about the project or setup, feel free to contact me.