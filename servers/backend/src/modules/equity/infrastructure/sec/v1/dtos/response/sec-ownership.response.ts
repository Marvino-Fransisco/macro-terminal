import z from "zod";

const value = z.object({ value: z.string().optional() }).optional();

export const secOwnershipResponseSchema = z.object({
  ownershipDocument: z.object({
    reportingOwner: z.array(
      z.object({
        reportingOwnerId: z.object({ rptOwnerName: z.string() }),
        reportingOwnerRelationship: z
          .object({
            isDirector: z.string().optional(),
            isOfficer: z.string().optional(),
            isTenPercentOwner: z.string().optional(),
            officerTitle: z.string().optional(),
          })
          .optional(),
      }),
    ),
    nonDerivativeTable: z
      .object({
        nonDerivativeTransaction: z
          .array(
            z.object({
              transactionDate: value,
              transactionCoding: z.object({ transactionCode: z.string().optional() }).optional(),
              transactionAmounts: z
                .object({
                  transactionShares: value,
                  transactionPricePerShare: value,
                })
                .optional(),
              postTransactionAmounts: z
                .object({ sharesOwnedFollowingTransaction: value })
                .optional(),
            }),
          )
          .optional(),
      })
      .optional()
      .catch(undefined),
  }),
});

export type SecOwnershipResponse = z.infer<typeof secOwnershipResponseSchema>;
