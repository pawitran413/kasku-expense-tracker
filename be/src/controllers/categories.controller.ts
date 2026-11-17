import type { Request, Response } from "express";
import { z } from "zod";
import * as categories from "../repositories/categories.repository.ts";

const nameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama kategori wajib diisi")
    .max(50, "Nama kategori maksimal 50 karakter"),
});

const idSchema = z.coerce.number().int().positive().max(2147483647);

export default {
  list: async (req: Request, res: Response) => {
    const rows = await categories.listByUser(req.userId);
    res.json(rows);
  },

  create: async (req: Request, res: Response) => {
    const parsed = nameSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Input tidak valid",
        fields: z.flattenError(parsed.error).fieldErrors,
      });
      return;
    }

    const created = await categories.create(req.userId, parsed.data.name);
    res.status(201).json(created);
  },

  rename: async (req: Request, res: Response) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) {
      res.status(400).json({ error: "ID tidak valid" });
      return;
    }

    const parsed = nameSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Input tidak valid",
        fields: z.flattenError(parsed.error).fieldErrors,
      });
      return;
    }

    const updated = await categories.rename(
      req.userId,
      id.data,
      parsed.data.name,
    );
    if (!updated) {
      res.status(404).json({ error: "Kategori tidak ditemukan" });
      return;
    }
    res.json(updated);
  },

  remove: async (req: Request, res: Response) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) {
      res.status(400).json({ error: "ID tidak valid" });
      return;
    }

    const deleted = await categories.remove(req.userId, id.data);
    if (!deleted) {
      res.status(404).json({ error: "Kategori tidak ditemukan" });
      return;
    }
    res.status(204).send();
  },
};
