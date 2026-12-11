import { z } from "zod";
import { idSchema, sendInvalid } from "../schemas.ts";
import type { Request, Response } from "express";
import * as transactions from "../repositories/transactions.repository.ts";

// Nominal diterima sebagai string atau angka, tapi selalu divalidasi sebagai teks
// agar tidak ada pembulatan float. Maksimal 12 digit + 2 desimal (sesuai NUMERIC(14,2)).
const amountSchema = z
  .union([z.string(), z.number()])
  .transform(String)
  .pipe(
    z
      .string()
      .regex(
        /^\d{1,12}(\.\d{1,2})?$/,
        "Nominal tidak valid (maksimal 2 desimal)",
      )
      .refine((v) => Number(v) > 0, "Nominal harus lebih dari 0"),
  );

const noteSchema = z.string().trim().max(500, "Catatan maksimal 500 karakter");

const createSchema = z.object({
  categoryId: idSchema,
  amount: amountSchema,
  note: noteSchema.optional(),
  date: z.coerce.date().optional(),
});

const updateSchema = z
  .object({
    categoryId: idSchema.optional(),
    amount: amountSchema.optional(),
    note: noteSchema.nullable().optional(),
    date: z.coerce.date().optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), {
    message: "Minimal 1 field harus diisi",
  });

const rangeShape = {
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
};
const validRange = (v: { from?: Date; to?: Date }) =>
  !v.from || !v.to || v.from < v.to;
const rangeError = {
  message: "'from' harus sebelum 'to'",
  path: ["to"],
};

const listQuery = z
  .object({
    ...rangeShape,
    categoryId: idSchema.optional(),
    page: z.coerce.number().int().min(1).max(100000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
  })
  .refine(validRange, rangeError);

const summaryQuery = z.object(rangeShape).refine(validRange, rangeError);

export default {
  list: async (req: Request, res: Response) => {
    const q = listQuery.safeParse(req.query);
    if (!q.success) {
      sendInvalid(res, q.error);
      return;
    }
    const { from, to, categoryId, page, limit } = q.data;

    const { rows, total } = await transactions.list(
      {
        userId: req.userId,
        from: from ?? null,
        to: to ?? null,
        categoryId: categoryId ?? null,
      },
      limit,
      (page - 1) * limit,
    );
    res.json({ data: rows, page, limit, total });
  },

  summary: async (req: Request, res: Response) => {
    const q = summaryQuery.safeParse(req.query);
    if (!q.success) {
      sendInvalid(res, q.error);
      return;
    }
    const rows = await transactions.summarize(
      req.userId,
      q.data.from ?? null,
      q.data.to ?? null,
    );
    res.json(rows);
  },

  getOne: async (req: Request, res: Response) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) {
      res.status(400).json({ error: "ID tidak valid" });
      return;
    }
    const row = await transactions.getById(req.userId, id.data);
    if (!row) {
      res.status(404).json({ error: "Transaksi tidak ditemukan" });
      return;
    }
    res.json(row);
  },

  create: async (req: Request, res: Response) => {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) {
      sendInvalid(res, parsed.error);
      return;
    }
    const { categoryId, amount, note, date } = parsed.data;

    const created = await transactions.create({
      userId: req.userId,
      categoryId,
      amount,
      note: note ?? null,
      date: date ?? null,
    });
    if (!created) {
      res.status(400).json({ error: "Kategori tidak valid" });
      return;
    }
    res.status(201).json(created);
  },

  update: async (req: Request, res: Response) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) {
      res.status(400).json({ error: "ID tidak valid" });
      return;
    }
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success) {
      sendInvalid(res, parsed.error);
      return;
    }

    const updated = await transactions.update(req.userId, id.data, parsed.data);
    if (!updated) {
      res
        .status(404)
        .json({ error: "Transaksi atau kategori tidak ditemukan" });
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
    const deleted = await transactions.remove(req.userId, id.data);
    if (!deleted) {
      res.status(404).json({ error: "Transaksi tidak ditemukan" });
      return;
    }
    res.status(204).send();
  },
};
