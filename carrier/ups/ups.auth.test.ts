import { getUPSAccessToken } from "./ups.auth";

describe("UPS Auth", () => {
    it("should cache token and reuse it", async () => {
        const token1 = await getUPSAccessToken();
        const token2 = await getUPSAccessToken();

        expect(token1).toBe(token2); // same token → cached
    });
});