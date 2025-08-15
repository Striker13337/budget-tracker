import { z } from "zod";

export const CreateTransactionSchema = z.object({
  //changed z.coerce.number() to z.number() to be able to run the code
  amount: z.coerce.number().positive().multipleOf(0.01),
  description: z.string().optional(),
  //changed z.coerce.date() to z.date() to be able to run the code
  date: z.coerce.date(),
  category: z.string(),
  type: z.union([z.literal("income"), z.literal("expense")]),

});

export type CreateTransactionSchemaType = z.infer<
  typeof CreateTransactionSchema>;