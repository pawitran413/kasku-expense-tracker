import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { z } from "zod";
import type { Request, Response } from "express";
import * as users from "../repositories/users.repository.ts";
import { JWT_SECRET } from "../config.ts";
import { sendInvalid } from "../schemas.ts";

const registerSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(128),
});

const updateSchema = z
  .object({
    monthlyBudget: z
      .union([z.string(), z.number()])
      .transform(String)
      .pipe(
        z
          .string()
          .regex(
            /^\d{1,12}(\.\d{1,2})?$/,
            "Nominal tidak valid (maksimal 2 desimal)",
          ),
      )
      .nullable(),
  })
  .strict();

const loginSchema = z.object({
  email: registerSchema.shape.email,
  password: z.string().min(1).max(128),
});

export default {
  register: async (req: Request, res: Response) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Input tidak valid",
        fields: z.flattenError(parsed.error).fieldErrors,
      });
      return;
    }
    const { name, email, password } = parsed.data;

    const passwordHash = await argon2.hash(password);
    const user = await users.createUser(name, email, passwordHash);
    res.status(201).json(user);
  },

  login: async (req: Request, res: Response) => {
    const parsed = loginSchema.safeParse(req.body);
    const DUMMY_HASH =
      "$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHR2YWx1ZTEyMw$RdescudvJCsgt3ub+b+dWRWJTmaaJObG";
    if (!parsed.success) {
      res.status(400).json({ error: "Input tidak valid" });
      return;
    }
    const { email, password } = parsed.data;

    const user = await users.findUserByEmail(email);
    const hashToVerify = user ? user.passwordHash : DUMMY_HASH;

    const valid = await argon2.verify(hashToVerify, password);
    if (!user || !valid) {
      res.status(401).json({ error: "Email atau password salah" });
      return;
    }

    const token = jwt.sign({}, JWT_SECRET, {
      subject: String(user.id),
      expiresIn: "1h",
      algorithm: "HS256",
    });
    res.json({ token });
  },

  updateMonthlyBudget: async (req: Request, res: Response) => {
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success) {
      sendInvalid(res, parsed.error);
      return;
    }

    const updated = await users.updateMonthlyBudget(
      req.userId,
      parsed.data.monthlyBudget,
    );
    if (!updated) {
      res.status(404).json({ error: "User tidak ditemukan" });
      return;
    }

    res.json(updated);
  },

  me: async (req: Request, res: Response) => {
    const user = await users.findUserById(req.userId);
    if (!user) {
      res.status(404).json({ error: "User tidak ditemukan" });
      return;
    }
    res.json(user);
  },
};
