
import { Before, After } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import { config } from '../config/config';
import { CustomWorld } from './world';
import { APIClient } from './api/api-client';

// BEFORE HOOK
Before(
    { name: 'Initialize API request context' },
    async function (this: CustomWorld) {

        console.log('\n🔵 BEFORE HOOK: Initializing API request context');

        this.apiContext = await request.newContext({
            baseURL: config.baseURL,
        });

        this.apiClient = new APIClient(this.apiContext);
        // Reset test data before every scenario
        const resetResponse = await this.apiClient.post('/api/test/reset', {});

        if (resetResponse.status() !== 200) {
            throw new Error('Failed to reset test data');
        }

        console.log('✅ Test data reset successfully');

        console.log('✅ BEFORE HOOK PASSED: API request context initialized');
    }
);

// AFTER HOOK
After(
    { name: 'Dispose API request context' },
    async function (this: CustomWorld) {

        console.log('\n🔵 AFTER HOOK: Disposing API request context');

        await this.apiContext.dispose();

        console.log('✅ AFTER HOOK PASSED: API request context disposed');
    }
);
