# API Learning Project

This project is a beginner-friendly API testing example using BDD with Cucumber, TypeScript, Axios, and Chai.

It uses ReqRes as a public API to demonstrate the core HTTP methods: GET, POST, PUT, and DELETE.

## Prerequisites

- Node.js and npm installed
- A ReqRes API key stored in a `.env` file as:

```bash
REQRES_API_KEY=your_api_key
```

## Install dependencies

Run the following in the project folder:

```bash
npm install
```

## Run the tests

Run the BDD test suite:

```bash
npm test
```

## Project structure

- `src/api/reqresClient.ts` - a small client for calling the ReqRes API
- `features/api.feature` - the BDD scenarios written in Gherkin
- `features/step_definitions/apiSteps.ts` - the step definitions that make the API calls and assert the responses



## What this project demonstrates

- how to structure a simple API test project
- how Gherkin scenarios map to step definitions
- how to send and validate GET, POST, PUT, and DELETE requests
- how to test a negative case by requesting a non-existent user and expecting a 404 response

## Learning notes

This project helped me understand the basic flow of API testing:

- a request is sent to an API endpoint
- the API returns a response
- the tests check that the response contains the expected values
- BDD makes the test intent readable in plain English
