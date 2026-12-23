import { APIRequestContext } from '@playwright/test';

export class APIClient {
    private apiContext: APIRequestContext;

    constructor(apiContext: APIRequestContext) {
        this.apiContext = apiContext;
    }

    async get(endpoint: string) {
        return await this.apiContext.get(endpoint);
    }

    async post(endpoint: string, requestBody: object) {
        return await this.apiContext.post(endpoint, { data: requestBody });
    }

    async put(endpoint: string, requestBody: object) {
        return await this.apiContext.put(endpoint, {
            data: requestBody
        });
    }

    async patch(endpoint: string, requestBody: object) {
        return await this.apiContext.patch(endpoint, {
            data: requestBody
        });
    }

    async delete(endpoint: string) {
        return await this.apiContext.delete(endpoint);
    }
}