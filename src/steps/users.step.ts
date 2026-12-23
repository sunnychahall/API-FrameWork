
import { Given, When, Then } from '@cucumber/cucumber';
import { User } from '../support/types/user.types';
import { CustomWorld } from '../support/world';
import { expect } from '@playwright/test';

import userPayload from '../data/payloads/users.json';
import updateUserPayload from '../data/payloads/updateUser.json';
import patchUserPayload from '../data/payloads/patchUser.json';

// Converts placeholders into actual values
function resolveFieldValue(value: string): string {
    if (value === '__EMPTY__') return '';
    if (value === '__SPACES__') return '   ';
    return value;
}

// Set API endpoint
Given('the API endpoint is {string}', function (this: CustomWorld, endpoint: string) {
    this.endpoint = endpoint;
});

// GET request
When('I send a GET request', async function (this: CustomWorld) {
    this.response = await this.apiClient.get(this.endpoint);
});

// Verify status code
Then('the response status code should be {int}', function (this: CustomWorld, statusCode: number) {
    expect(this.response.status()).toBe(statusCode);
});

// Verify validation error
Then('the response should contain the validation error message', async function (this: CustomWorld) {
    const responseBody = await this.response.json();

    expect(responseBody.message).toBe(
        'Name, role and valid email are required'
    );
});

// Verify all users
Then('the response should contain users', async function (this: CustomWorld) {
    const responseBody: User[] = await this.response.json();

    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody.length).toBeGreaterThanOrEqual(3);

    expect(responseBody[0]!.name).toBe('Sunny');
    expect(responseBody[0]!.role).toBe('Tester');
    expect(responseBody[0]!.email).toBe('sunny@test.com');
});

// POST valid user
When('I send a post request with user payload', async function (this: CustomWorld) {
    this.response = await this.apiClient.post(this.endpoint, userPayload);
});

// Verify created user
Then('the response should contain the created user', async function (this: CustomWorld) {
    const responseBody: User = await this.response.json();

    expect(responseBody.name).toBe(userPayload.name);
    expect(responseBody.role).toBe(userPayload.role);
    expect(responseBody.email).toBe(userPayload.email);
});

// PUT request
When('I update the user with PUT request', async function (this: CustomWorld) {
    this.response = await this.apiClient.put(
        this.endpoint,
        updateUserPayload
    );
});

// Verify updated user
Then('the response should contain the updated user', async function (this: CustomWorld) {
    const responseBody: User = await this.response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe(updateUserPayload.name);
    expect(responseBody.role).toBe(updateUserPayload.role);
    expect(responseBody.email).toBe(updateUserPayload.email);
});

// PATCH request
When('I update the user with PATCH request', async function (this: CustomWorld) {
    this.response = await this.apiClient.patch(
        this.endpoint,
        patchUserPayload
    );
});

// Verify partially updated user
Then('the response should contain the partially updated user', async function (this: CustomWorld) {
    const responseBody: User = await this.response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Sunny');
    expect(responseBody.role).toBe(patchUserPayload.role);
    expect(responseBody.email).toBe('sunny@test.com');
});

// DELETE request
When('I delete the user', async function (this: CustomWorld) {
    this.response = await this.apiClient.delete(this.endpoint);
});

// Request deleted user
When('I request the deleted user', async function (this: CustomWorld) {
    this.response = await this.apiClient.get(this.endpoint);
});

// Verify requested user
Then('the response should contain the requested user', async function (this: CustomWorld) {
    const responseBody: User = await this.response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Sunny');
    expect(responseBody.role).toBe('Tester');
    expect(responseBody.email).toBe('sunny@test.com');
});

// Reusable POST step for all negative test cases
When(
    'I send a POST request with name {string}, role {string}, and email {string}',
    async function (this: CustomWorld, name: string, role: string, email: string) {

        // Get existing users before POST
        const existingUsersResponse = await this.apiClient.get('/api/users');

        expect(existingUsersResponse.status()).toBe(200);

        const existingUsers: User[] = await existingUsersResponse.json();

        // Store existing user count
        this.userCountBeforeRequest = existingUsers.length;

        // Prepare request payload
        const payload: { name: string; role: string; email?: string } = {
            name: resolveFieldValue(name),
            role: resolveFieldValue(role)
        };

        if (email !== '__MISSING__') {
            payload.email = resolveFieldValue(email);
        }

        // Send POST request
        this.response = await this.apiClient.post(this.endpoint, payload);
    }
);

// Verify invalid user was not created
Then('the invalid user should not be created', async function (this: CustomWorld) {

    const response = await this.apiClient.get('/api/users');

    expect(response.status()).toBe(200);

    const users: User[] = await response.json();

    expect(users).toHaveLength(this.userCountBeforeRequest);
});
