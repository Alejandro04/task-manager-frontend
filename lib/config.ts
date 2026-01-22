/**
 * AWS Cognito Configuration
 * 
 * This file contains the configuration for AWS Cognito authentication.
 * Make sure to set up the environment variables in .env.local
 */

export const cognitoConfig = {
  userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID || '',
  clientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID || '',
  region: process.env.NEXT_PUBLIC_COGNITO_REGION || 'us-east-1',
};

/**
 * API Configuration
 */
export const apiConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
};
