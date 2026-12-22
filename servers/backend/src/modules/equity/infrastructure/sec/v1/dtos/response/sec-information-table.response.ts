import z from "zod";

export const secInformationTableResponseSchema = z.object({
  informationTable: z.object({
    infoTable: z.array(
      z.object({
        nameOfIssuer: z.string(),
        cusip: z.string(),
        value: z.coerce.number(),
        shrsOrPrnAmt: z.object({ sshPrnamt: z.coerce.number() }),
        putCall: z.string().optional(),
      }),
    ),
  }),
});

export type SecInformationTableResponse = z.infer<typeof secInformationTableResponseSchema>;
