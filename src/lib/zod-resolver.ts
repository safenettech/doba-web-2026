import type { FieldValues, Resolver } from "react-hook-form";
import type { ZodType } from "zod";

export function zodResolver<TFieldValues extends FieldValues>(
  schema: ZodType<TFieldValues>
): Resolver<TFieldValues> {
  return async (values) => {
    const result = await schema.safeParseAsync(values);

    if (result.success) {
      return {
        values: result.data,
        errors: {},
      };
    }

    const fieldErrors = result.error.flatten().fieldErrors;

    const errors = Object.fromEntries(
      Object.entries(fieldErrors).map(([key, value]) => [
        key,
        {
          type: "validation" as const,
          message: value?.[0] ?? "Invalid value",
        },
      ])
    ) as Record<string, { type: "validation"; message: string }>;

    return {
      values: values as TFieldValues,
      errors,
    } as ReturnType<Resolver<TFieldValues>>;
  };
}
