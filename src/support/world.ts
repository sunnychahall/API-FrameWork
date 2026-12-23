import { World, setWorldConstructor } from '@cucumber/cucumber';
import { APIRequestContext, APIResponse } from '@playwright/test';
import { APIClient } from './api/api-client';

export class CustomWorld extends World {
    apiContext!: APIRequestContext;
    apiClient!: APIClient;
    endpoint!: string;
    response!: APIResponse;
    userCountBeforeRequest!: number;
}

setWorldConstructor(CustomWorld);