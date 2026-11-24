import type { Response } from "express";
import { z } from "zod";

export const idSchema = z.coerce.number().int().positive().max(2147483647);

export function sendInvalid(res: Response, error: z.ZodError) {
  const { fieldErrors, formErrors } = z.flattenError(error);

  res.status(400).json({
    error: "Input tidak valid",
    fields: fieldErrors,
    form: formErrors,
  });
}
