import { z } from "zod";

export const signUpInput = z.object({
  username: z.string(),
  password: z.string(),
});

export type signupParams = z.infer<typeof signUpInput>;
