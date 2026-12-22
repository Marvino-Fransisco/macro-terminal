import z from "zod";

const texts = z.array(z.string());

export const secSubmissionsResponseSchema = z.object({
  name: z.string(),
  sicDescription: z.string().nullish(),
  exchanges: z.array(z.string().nullable()).nullish(),
  fiscalYearEnd: z.string().nullish(),
  filings: z.object({
    recent: z.object({
      accessionNumber: texts,
      filingDate: texts,
      reportDate: texts,
      form: texts,
      primaryDocument: texts,
      items: texts,
    }),
  }),
});

export type SecSubmissionsResponse = z.infer<typeof secSubmissionsResponseSchema>;
