import { z } from "zod";

export const carSchema = z.object({
    brand: z
        .string()
        .min(3, "brand must contain at least 3 characters")
        .max(20, "brand must contain at most 20 characters")
        .regex(/^[a-zA-Zа-яА-ЯєЄіІїЇґҐ]+$/, "Your brand value did not match pattern"),

    price: z
        .number()
        .min(0, "min price is 0")
        .max(1000000, "max price is 1000000"),

    year: z
        .number()
        .min(1990, "min year is 1990")
        .max(2025, "max year is 2025"),
});
export type CarForm = z.infer<typeof carSchema>;
