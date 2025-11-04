# Kambaz Next.js Application

A comprehensive web application built with Next.js, React, Redux, and Bootstrap, demonstrating state management, CRUD operations, and modern web development practices.

## Assignment 4 (a4) - Maintaining State in React Applications

This branch contains the implementation of Chapter 4 exercises including:

### Lab 4 Exercises
- **Event Handling**: ClickEvent, PassingDataOnEvent, PassingFunctions, EventObject
- **State Management**: Counter, BooleanStateVariables, StringStateVariables, DateStateVariable, ObjectStateVariable, ArrayStateVariable
- **Component Communication**: ParentStateComponent, ChildStateComponent
- **Redux Examples**: HelloRedux, CounterRedux, AddRedux, TodoList with full Redux integration

### Kambaz Application Features
- **Dashboard**: Full CRUD operations for courses (Create, Read, Update, Delete)
- **Courses**: Dynamic course navigation with Redux state management
- **Modules**: Create, edit, and delete modules with inline editing
- **Assignments**: Complete assignment management with editor
- **Account**: Signin/Signout functionality with user profiles
- **Enrollments**: Course enrollment management for students
- **Grades**: View student grades

## Technologies Used

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **Redux Toolkit**: State management
- **TypeScript**: Type safety
- **Bootstrap 5**: CSS framework
- **React Bootstrap**: React components for Bootstrap
- **React Icons**: Icon library
- **UUID**: Unique ID generation

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd kambaz-next-js

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
kambaz-next-js/
├── app/
│   ├── (Kambaz)/           # Kambaz application
│   │   ├── Account/        # User authentication
│   │   ├── Dashboard/      # Course dashboard
│   │   ├── Courses/        # Course management
│   │   │   └── [cid]/      # Dynamic course routes
│   │   │       ├── Home/
│   │   │       ├── Modules/
│   │   │       ├── Assignments/
│   │   │       └── Grades/
│   │   ├── Database/       # Mock database
│   │   ├── Enrollments/    # Enrollment management
│   │   └── store.ts        # Redux store
│   └── Labs/               # Lab exercises
│       └── Lab4/           # Chapter 4 exercises
│           ├── ReduxExamples/
│           └── store.ts
├── public/
│   └── images/
└── README.md
```

## Features Implemented

### Lab 4 - State Management
- ✅ Event handling with various patterns
- ✅ Component state with useState hook
- ✅ Application state with Redux
- ✅ Redux Toolkit integration
- ✅ Todo list with Redux

### Kambaz Application
- ✅ Course CRUD operations with Redux
- ✅ Module CRUD operations with Redux
- ✅ Assignment CRUD operations with Redux
- ✅ User authentication and profiles
- ✅ Enrollment management
- ✅ Grade viewing
- ✅ Dynamic routing
- ✅ State persistence across navigation

## Test Users

- **Student**: alice / alice123
- **Faculty**: bob / bob123  
- **Admin**: admin / admin123

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Configure environment variables if needed
4. Deploy

### Branch Deployments

To enable branch deployments in Vercel:
1. Go to your project settings in Vercel
2. Navigate to Git → Branch Deployments
3. Select "All" to deploy all branches

The a4 branch will be available at: `https://your-project-name-a4.vercel.app`

## Student Information

- **Name**: Joel Brook
- **Section**: 01

## Links

- **Live Application**: [Vercel Deployment URL]
- **GitHub Repository**: [Repository URL]
- **Lab Exercises**: /Labs
- **Kambaz Dashboard**: /Dashboard

## License

This project is created for educational purposes as part of the Web Development course.
