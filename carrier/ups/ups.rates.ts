import { NetworkError } from "../../errors/errors";
import { Rate, RateRequest } from "../../services/rate/rate.types";
import { mockFetchUPS } from "./ups.mock-client";
import { mapToUPSRateRequest } from "./ups.request.map";
import { mapUPSResponse } from "./ups.response.map";
import { validateUPSRequest } from "./ups.validate";

export const getUPSRates = async (req: RateRequest): Promise<Rate[]> => {
    // Convert Generic Request to UPS Specific Request
    const upsReq = mapToUPSRateRequest(req);

    // Since generic Request are validated already
    // We just need to validate UPS specific parameters
    validateUPSRequest(upsReq);

    try {
        // Mock Fetching
        // In real time we will be using a http client
        // hat takes the generic request and sends it
        const data = await mockFetchUPS(upsReq);
        return mapUPSResponse(data);

    } catch (error) {
        throw new NetworkError("Failed to fetch UPS rates", error);
    }
}