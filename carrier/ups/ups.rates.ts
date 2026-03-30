import { NetworkError } from "../../errors/errors";
import { Rate, RateRequest } from "../../services/rate/rate.types";
import { getUPSAccessToken } from "./ups.auth";
import { mockFetchUPSRates } from "./ups.mock-client";
import { mapToUPSRateRequest } from "./ups.request.map";
import { mapUPSResponse } from "./ups.response.map";
import { validateUPSRequest } from "./ups.validate";

export const getUPSRates = async (req: RateRequest): Promise<Rate[]> => {
    // Convert generic rate request into UPS-specific request format
    const upsReq = mapToUPSRateRequest(req);

    // Generic request validation is assumed to be done upstream
    // Here we validate only UPS-specific constraints/fields
    validateUPSRequest(upsReq);

    try {
        // In a real implementation:
        // - Acquire UPS OAuth access token using client credentials
        // - Use an HTTP client (axios/fetch wrapper) to call UPS Rates API
        // - Attach token in request headers

        // For this mock setup:
        // - Retrieve a simulated access token
        // - Call mocked UPS rate API
        const token = await getUPSAccessToken();
        const data = await mockFetchUPSRates(upsReq, token);

        // Map UPS response into generic Rate for internal use
        return mapUPSResponse(data);

    } catch (error) {
        // Wrap external/API errors into NetworkError we created
        // This keeps error handling consistent across different carriers
        throw new NetworkError("Failed to fetch UPS rates", error);
    }
}