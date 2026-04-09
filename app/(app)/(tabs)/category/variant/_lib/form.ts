import { z } from "zod";

export const variantTagsSchema = z
  .array(z.string().min(1, "Tag cannot be empty"))
  .min(1, "Add at least one tag");

export const createVariantFormSchema = z.object({
  variants: z.array(variantTagsSchema).min(1, "Add at least one variant"),
});

export type CreateVariantFormValues = z.infer<typeof createVariantFormSchema>;

export function toVariantInputForm(values: CreateVariantFormValues): VariantInputForm[] {
  return values.variants.map((tags) => ({ tags }));
}
