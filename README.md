# Task Management System

A full-stack Task Management Web Application built for the HCL Tech assignment using **ASP.NET Core 6 Web API**, **Angular**, and **SQL Server**.

This application allows users to create, view, update, and delete tasks, along with managing task status as **Pending** or **Completed**.

---

## Tech Stack

### Backend
- ASP.NET Core 6 Web API
- Entity Framework Core 6
- SQL Server
- Layered Architecture:
  - Controller
  - Service
  - Repository

### Frontend
- Angular
- Standalone Components
- Angular Routing
- HttpClient
- Reactive Forms
- Custom CSS UI

### Database
- SQL Server
- EF Core Migrations

---

## Features

### Task Features
- View all tasks
- View task by ID
- Add a new task
- Edit an existing task
- Delete a task
- Mark task status as Pending or Completed

### Backend Features
- RESTful Web API
- SQL Server integration
- EF Core migrations
- DTO-based request/response design
- Validation using Data Annotations
- Clean layered architecture
- Swagger API testing

### Frontend Features
- Task list page
- Create task page
- Edit task page
- Form validation
- Responsive UI
- Clean and modern design
- Status badges
- Delete confirmation
- Loading and empty states

---

## Project Structure

```text
TaskManagementSystem
├── TaskManagement.Api
│   ├── Controllers
│   ├── Data
│   ├── DTOs
│   ├── Mappings
│   ├── Models
│   │   ├── Entities
│   │   └── Enums
│   ├── Repositories
│   │   └── Interfaces
│   ├── Services
│   │   └── Interfaces
│   ├── Migrations
│   ├── Program.cs
│   └── appsettings.json
│
├── task-management-ui
│   ├── src
│   │   ├── app
│   │   ├── environments
│   │   └── styles.css
│   ├── angular.json
│   └── package.json
│
└── TaskManagementSystem.sln
