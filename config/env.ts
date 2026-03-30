// Utility to read and validate required UPS environment variables at runtime
// Fail quickly and gracefully if any required config is missing
import "dotenv/config";

export const getEnv = () => {
    const {
        UPS_CLIENT_ID,
        UPS_CLIENT_SECRET,
        UPS_BASE_URL,
    } = process.env;

    if (!UPS_CLIENT_ID) {
        throw new Error("Missing UPS_CLIENT_ID");
    }

    if (!UPS_CLIENT_SECRET) {
        throw new Error("Missing UPS_CLIENT_SECRET");
    }

    if (!UPS_BASE_URL) {
        throw new Error("Missing UPS_BASE_URL");
    }

    return {
        UPS_CLIENT_ID,
        UPS_CLIENT_SECRET,
        UPS_BASE_URL,
    };
}