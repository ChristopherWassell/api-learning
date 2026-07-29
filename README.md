# API Learning Project

This project is a simple beginner-friendly API testing example using BDD with Cucumber, TypeScript, Axios, and Chai.

It uses ReqRes as the public API example so the project can demonstrate the core HTTP methods: GET, POST, PUT, and DELETE.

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

## What is included

- `src/api/reqresClient.ts` - a small client for calling the ReqRes API
- `features/api.feature` - the BDD scenario written in Gherkin
- `features/step_definitions/apiSteps.ts` - the step definitions that make the API call and assert the response

## What this project demonstrates

- how to structure a basic API test project
- how a feature file maps to step definitions
- how to send a GET request and check a response field

## My Learning

This project helped me understand the basic flow of API testing:

- a request is sent to an API endpoint
- the API returns a response with data
- a test can check that the response contains the expected values
- BDD allows the test scenario to be written in plain English before the automation is added

In this example, I used ReqRes to learn the basic API actions and validate the responses using Cucumber and Chai.

### 1. Create a method in your API client

An API client is a small helper class that keeps all your API calls in one place. A method is just a named function inside that class. For example, you can create a method called `getUser` so your test can ask for a user from ReqRes without needing to know the details of the request.

### 2. Call the HTTP method

The HTTP method tells the API what kind of action you want to do. For a GET request, you use `axios.get(...)`. For a DELETE request, you would use `axios.delete(...)`. This is the part that actually sends the request to the API.

### 3. Point it at the endpoint you want to remove

An endpoint is the specific URL for the action you want to perform. For example, if you want to delete a resource, you point your request at that resource's URL. In simple terms, the method says what action to do, and the endpoint says where to do it.
# api-learning
