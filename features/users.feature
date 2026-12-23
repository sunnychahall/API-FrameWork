
Feature: Users API

  @TC_API_USERS_001
  Scenario: Get all users successfully
    Given the API endpoint is "/api/users"
    When I send a GET request
    Then the response status code should be 200
    And the response should contain users

  @TC_API_USERS_002
  Scenario: Create a new user successfully
    Given the API endpoint is "/api/users"
    When I send a post request with user payload
    Then the response status code should be 201
    And the response should contain the created user

  @TC_API_USERS_003
  Scenario: Update an existing user successfully
    Given the API endpoint is "/api/users/1"
    When I update the user with PUT request
    Then the response status code should be 200
    And the response should contain the updated user

  @TC_API_USERS_004
  Scenario: Partially update an existing user successfully
    Given the API endpoint is "/api/users/1"
    When I update the user with PATCH request
    Then the response status code should be 200
    And the response should contain the partially updated user

  @TC_API_USERS_005
  Scenario: Delete an existing user successfully
    Given the API endpoint is "/api/users/1"
    When I delete the user
    Then the response status code should be 204
    When I request the deleted user
    Then the response status code should be 404

  @TC_API_USERS_006
  Scenario: Get a user by ID successfully
    Given the API endpoint is "/api/users/1"
    When I send a GET request
    Then the response status code should be 200
    And the response should contain the requested user

  @negative
  Scenario Outline: Reject user creation with invalid data
    Given the API endpoint is "/api/users"
    When I send a POST request with name "<name>", role "<role>", and email "<email>"
    Then the response status code should be 400
    And the response should contain the validation error message
    And the invalid user should not be created

    @TC_API_USERS_007
    Examples: Invalid email
      | name    | role   | email |
      | Michael | Tester | abc   |

    @TC_API_USERS_008
    Examples: Missing email
      | name    | role   | email        |
      | Michael | Tester | __MISSING__  |

    @TC_API_USERS_009
    Examples: Empty name
      | name        | role   | email            |
      | __EMPTY__   | Tester | michael@test.com |

    @TC_API_USERS_010
    Examples: Empty role
      | name    | role        | email            |
      | Michael | __EMPTY__   | michael@test.com |

    @TC_API_USERS_011
    Examples: Empty email
      | name    | role   | email       |
      | Michael | Tester | __EMPTY__   |

    @TC_API_USERS_012
    Examples: Name containing only spaces
      | name        | role   | email            |
      | __SPACES__  | Tester | michael@test.com |

    @TC_API_USERS_013
    Examples: Role containing only spaces
      | name    | role        | email            |
      | Michael | __SPACES__  | michael@test.com |
