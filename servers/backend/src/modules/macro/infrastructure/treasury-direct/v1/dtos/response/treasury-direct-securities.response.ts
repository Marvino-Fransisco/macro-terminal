import z from "zod";

export const treasuryDirectSecuritiesResponseSchema = z.array(
  z.object({
    competitiveAuctionCloseDate: z.string(),
    issueDate: z.string(),
    type: z.string(),
    originalSecurityTerm: z.string(),
    securityTerm: z.string(),
    reopening: z.string(),
    offeringAmount: z.string(),
    highYield: z.string(),
    bidToCoverRatio: z.string(),
  }),
);

export type TreasuryDirectSecuritiesResponse = z.infer<
  typeof treasuryDirectSecuritiesResponseSchema
>;
