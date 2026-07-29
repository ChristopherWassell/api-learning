import { Given, Then } from "@cucumber/cucumber";
import { expect } from "chai";
import { ReqresClient } from "../../src/api/reqresClient";

const reqresClient = new ReqresClient();
let lastResponse: any;
let lastStatusCode: number | undefined;
let createdUserId: string | undefined;

Given("I request the list of users", async function () {
  const response = await reqresClient.getUsers();
  lastResponse = response.data;
  lastStatusCode = response.status;
});

Then("the response should include a list of users", function () {
  expect(lastResponse?.data).to.be.an("array");
});

Given("I request user {string}", async function (userId: string) {
  const response = await reqresClient.getUser(userId);
  lastResponse = response.data?.data ?? response.data;
  lastStatusCode = response.status;
});

Given("I create a user with name {string} and job {string}", async function (name: string, job: string) {
  const response = await reqresClient.createUser(name, job);
  lastResponse = response.data;
  lastStatusCode = response.status;
  createdUserId = String(response.data.id);
});

Then("the response first name should be {string}", function (expectedFirstName: string) {
  expect(lastResponse?.first_name).to.equal(expectedFirstName);
});

Then("the response name should be {string}", function (expectedName: string) {
  expect(lastResponse?.name).to.equal(expectedName);
});

Then("the response should include a user id", function () {
  expect(lastResponse?.id).to.exist;
});

Given("I update user {string} with name {string} and job {string}", async function (userId: string, name: string, job: string) {
  const response = await reqresClient.updateUser(userId, name, job);
  lastResponse = response.data;
  lastStatusCode = response.status;
});

Then("the response job should be {string}", function (expectedJob: string) {
  expect(lastResponse?.job).to.equal(expectedJob);
});

Given("I delete the created user", async function () {
  if (!createdUserId) {
    throw new Error("No created user ID available");
  }

  const response = await reqresClient.deleteUser(createdUserId);
  lastResponse = response.data;
  lastStatusCode = response.status;
});

Then("the response status code should be {int}", function (expectedStatusCode: number) {
  expect(lastStatusCode).to.equal(expectedStatusCode);
});