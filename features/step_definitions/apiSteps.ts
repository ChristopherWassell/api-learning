import { Given, Then, setWorldConstructor, World } from "@cucumber/cucumber";
import { expect } from "chai";
import { ReqresClient } from "../../src/api/reqresClient";

class CustomWorld extends World {
  lastResponse: any;
  lastStatusCode: number | undefined;
  createdUserId: string | undefined;
}

setWorldConstructor(CustomWorld);

const reqresClient = new ReqresClient();

Given("I request the list of users", async function (this: CustomWorld) {
  const response = await reqresClient.getUsers();
  this.lastResponse = response.data;
  this.lastStatusCode = response.status;
});

Then("the response should include users with ids and first names", function (this: CustomWorld) {
  const users = this.lastResponse?.data;

  expect(users).to.be.an("array");
  expect(users).to.have.length.greaterThan(0);

  const firstUser = users[0];
  expect(firstUser).to.be.an("object");
  expect(firstUser).to.have.property("id");
  expect(firstUser).to.have.property("first_name");
});

Given("I request user {string}", async function (this: CustomWorld, userId: string) {
  const response = await reqresClient.getUser(userId);
  this.lastResponse = response.data?.data ?? response.data;
  this.lastStatusCode = response.status;
});

Given("I create a user with name {string} and job {string}", async function (this: CustomWorld, name: string, job: string) {
  const response = await reqresClient.createUser(name, job);
  this.lastResponse = response.data;
  this.lastStatusCode = response.status;

  const createdId = response.data?.id;
  if (createdId === undefined || createdId === null) {
    throw new Error("No user ID in response");
  }

  this.createdUserId = String(createdId);
});

Then("the response first name should be {string}", function (this: CustomWorld, expectedFirstName: string) {
  expect(this.lastResponse?.first_name).to.equal(expectedFirstName);
});

Then("the response name should be {string}", function (this: CustomWorld, expectedName: string) {
  expect(this.lastResponse?.name).to.equal(expectedName);
});

Then("the response should include a user id", function (this: CustomWorld) {
  expect(this.lastResponse?.id).to.exist;
});

Given("I update user {string} with name {string} and job {string}", async function (this: CustomWorld, userId: string, name: string, job: string) {
  const response = await reqresClient.updateUser(userId, name, job);
  this.lastResponse = response.data;
  this.lastStatusCode = response.status;
});

Then("the response job should be {string}", function (this: CustomWorld, expectedJob: string) {
  expect(this.lastResponse?.job).to.equal(expectedJob);
});

Given("I delete the created user", async function (this: CustomWorld) {
  if (!this.createdUserId) {
    throw new Error("No created user ID available");
  }

  const response = await reqresClient.deleteUser(this.createdUserId);
  this.lastResponse = response.data;
  this.lastStatusCode = response.status;
});

Then("the response status code should be {int}", function (this: CustomWorld, expectedStatusCode: number) {
  expect(this.lastStatusCode).to.equal(expectedStatusCode);
});