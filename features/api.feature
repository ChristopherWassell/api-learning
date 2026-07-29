Feature: Simple API testing with BDD
  As a beginner tester
  I want to call a public API and validate the response

  Scenario: Get a user from ReqRes
    Given I request user "2"
    Then the response first name should be "Janet"
    And the response should include a user id

  Scenario: Create a new user on ReqRes
    Given I create a user with name "ChrisIsGod" and job "Master of the universe"
    Then the response name should be "ChrisIsGod"
    And the response should include a user id

  Scenario: Update an existing user on ReqRes
    Given I update user "2" with name "ChrisIsGod" and job "Senior tester"
    Then the response name should be "ChrisIsGod"
    And the response job should be "Senior tester"

  Scenario: Delete the user we created
    Given I create a user with name "ChrisIsGod" and job "Master of the universe"
    And I delete the created user
    Then the response status code should be 204

  Scenario: Get a non-existent user
    Given I request user "23"
    Then the response status code should be 404
