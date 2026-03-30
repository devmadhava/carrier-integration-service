// In a real-world setup, the token would be issued by the UPS OAuth API
// and stored securely (e.g., in-memory store, secure storage, or a vault).
// For this mock implementation, we keep it simple and store it as a plain string.

import { getEnv } from "../../config/env";
import { mockFetchUPSToken } from "./ups.mock-client";

// In production, this would be a real OAuth token flow using client credentials.
// Here, we simulate it with a static token and minimal validation,
// only ensuring that client credentials conceptually "exist".

let cachedToken: string | null = null;
let tokenExpiry: number | null = null;

export const getUPSAccessToken = async () => {
    // Simulate token lifecycle management (caching + expiry)
    // [Fetch access token from UPS
    // Use secret key to authenticate
    // Return access token]

    // Get required env
    const { UPS_CLIENT_ID, UPS_CLIENT_SECRET } = getEnv();

    const now = Date.now();

    // If a valid (non-expired) token exists in memory, reuse it
    if (cachedToken && tokenExpiry && now < tokenExpiry) {
        return cachedToken;
    }

    if (!UPS_CLIENT_ID || !UPS_CLIENT_SECRET) {
        throw new Error("Invalid UPS credentials");
    }

    // Otherwise, fetch a new token from the mock API
    // In real OAuth (non-JWT), expiry is tracked externally (not inside the token itself)
    const tokenResponse = await mockFetchUPSToken();
    cachedToken = tokenResponse.access_token;
    // Store expiry timestamp
    tokenExpiry = now + tokenResponse.expires_in;
    return cachedToken;
}