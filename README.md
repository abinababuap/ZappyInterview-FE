# Interview Scheduling System - Frontend

## Overview

This repository contains the Angular frontend for the Interview Scheduling System.

The frontend consumes the Django REST APIs to manage candidates, schedule interviews, update interview status, and display dashboard statistics.

---

# Technology Stack

- Angular 22
- TypeScript
- Bootstrap
- HttpClient

---

# Features

## Dashboard

- Total Candidates
- Total Interviews
- Completed Interviews
- Cancelled Interviews
- Upcoming Interviews

## Candidate Module

- Add Candidate
- View Candidate List

## Interview Module

- Schedule Interview
- View Interview List
- Update Interview Status

## Validation

Displays backend validation errors returned from Django APIs.

---

# Setup Instructions

Clone the repository

```bash
git clone <frontend-repository-url>
```

Navigate to the project

```bash
cd interview-ui
```

Install dependencies

```bash
npm install
```

Run the application

```bash
ng serve
```

Frontend URL

```
http://localhost:4200/
```

Ensure the backend server is running before starting the frontend.

---

# Architecture Decisions

- Angular Standalone Components are used instead of NgModules.
- Separate services are created for Candidates, Interviews, and Dashboard.
- Models (interfaces) are used for strong typing.
- Components are organized by feature for better maintainability.

---

# Assumptions

- Backend API is available at `http://127.0.0.1:8000/api/`.
- Bootstrap is used for basic styling.
- Authentication is not part of this implementation.

---

# AI Usage Disclosure

### AI Tool Used

- ChatGPT

### AI Assisted With

- Component structure suggestions
- Angular service boilerplate
- Debugging assistance
- README preparation

### Implemented Manually

- Component development
- API integration
- Form handling
- State updates
- UI testing and debugging