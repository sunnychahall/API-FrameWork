# API Automation Framework

A TypeScript-based API automation framework built using **Playwright API Testing**, **Cucumber BDD**, and **Node.js**.

## Project Overview

This project demonstrates API automation using reusable components, Behavior-Driven Development (BDD), and structured test scenarios.

## Technology Stack

- TypeScript
- Playwright APIRequestContext
- Cucumber BDD
- Node.js
- npm

## Current Features

- GET, POST, PUT, PATCH and DELETE API testing
- Reusable API client
- Cucumber feature files and step definitions
- Scenario Outlines for data-driven testing
- Positive and negative test scenarios
- Environment-based configuration
- Test data reset before scenarios
- TypeScript compilation

## Project Structure

```text
API-FrameWork/
├── features/
│   └── users.feature
├── src/
│   ├── config/
│   ├── data/
│   │   └── payloads/
│   ├── steps/
│   └── support/
│       ├── api/
│       ├── auth/
│       └── types/
├── mock-server.js
├── cucumber.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── .env.example
└── .gitignore
```

## Setup and Installation

```bash
git clone https://github.com/sunnychahall/API-FrameWork.git
cd API-FrameWork
npm install
cp .env.example .env.local
```

## Run the Project

Start the mock API server:

```bash
npm run mock
```

Build the TypeScript project:

```bash
npm run build
```

Run all API tests in a separate terminal:

```bash
npm test
```

Run a specific test case:

```bash
npx cucumber-js --tags "@TC_API_USERS_001"
```

## Environment Configuration

Configure the `.env.local` file:

```env
TEST_ENV=local
BASE_URL=http://localhost:3000
```

## Test Coverage

The Users API currently covers:

- Retrieving all users
- Retrieving a user by ID
- Creating users
- Updating users using PUT and PATCH
- Deleting users
- Invalid email validation
- Missing and empty field validation
- Whitespace-only input validation

## Project Status

This framework is actively being developed. Planned improvements include response schema validation, authentication, additional API coverage, reporting, Jenkins CI/CD and Jira integration.