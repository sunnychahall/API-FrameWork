
import { config as loadEnv } from 'dotenv';

const selectedEnvironment = process.env.TEST_ENV || 'local';

// Load the selected environment file
loadEnv({
  path: `.env.${selectedEnvironment}`,
});

// Read configuration values
const baseURL = process.env.BASE_URL;

// Validate required configuration
if (!baseURL) {
  throw new Error(
    `BASE_URL is missing in .env.${selectedEnvironment}`,
  );
}

// Export configuration for other files
export const config = {
  environment: process.env.TEST_ENV || selectedEnvironment,
  baseURL,
};
