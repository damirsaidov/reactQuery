# Async Todo Application with React Query

## Overview

This project is a simple Todo application built with **React** and **Vite**, demonstrating asynchronous state management using **React Query (@tanstack/react-query)**. The application focuses on handling server-side state, including data fetching, caching, synchronization, and mutation management.

The project is intended for educational and examination purposes, showcasing best practices for managing async data in modern React applications.

---

## Features

- Asynchronous fetching of todos from an API
- Create, update, and delete todo items
- Automatic caching and background refetching
- Loading and error state handling
- Separation of client state and server state
- Clean and modular project structure

---

## Technologies Used

- **React**
- **Vite**
- **@tanstack/react-query**
- **JavaScript / TypeScript** (depending on implementation)
- **REST API** (mock or real backend)

---

## Project Structure

src/
├── api/ # API request functions
├── components/ # Reusable UI components
├── hooks/ # Custom React Query hooks
├── pages/ # Application pages
├── App.jsx
├── main.jsx

yaml


---

## Installation and Setup

1. Clone the repository:

```
git clone https://github.com/damirsaidov/tanstackQuery.git
cd tanstackQuery
Install dependencies:
```

```
npm install
```
Run the development server:


```
npm run dev
```
The application will be available at:

http://localhost:5173
React Query Usage
React Query is used to manage all server-side data, including:

useQuery for fetching todos

useMutation for creating, updating, and deleting todos

Query invalidation to keep data in sync

Centralized configuration using QueryClient

Example responsibilities handled by React Query:

Caching

Background refetching

Request deduplication

Error and loading states

Educational Purpose
This project is part of an examination/learning exercise to demonstrate:

Understanding of async state management

Proper usage of React Query

Clean React application architecture

Handling server data efficiently

Notes
This project does not focus on styling.

Authentication and authorization are out of scope.

The API can be mocked or replaced with any REST backend.

License
This project is provided for educational purposes only.

## Developed By 
Saiddamir(mowni)