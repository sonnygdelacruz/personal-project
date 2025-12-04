import z from "zod";

const auth = z.object({
  id: z.number(),
  username: z.string(),
});



export type Auth = z.infer<typeof auth>;
