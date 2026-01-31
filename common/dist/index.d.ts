import { z } from "zod";
export declare const signUpInput: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export type signupParams = z.infer<typeof signUpInput>;
//# sourceMappingURL=index.d.ts.map