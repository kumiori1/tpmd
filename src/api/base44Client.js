import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68c82d8a2248954ab335ceec", 
  requiresAuth: true // Ensure authentication is required for all operations
});
