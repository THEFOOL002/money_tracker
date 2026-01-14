"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { RecordType } from "@prisma/client";

function parseAmount(value: string) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    return 0;
  }
  return parsed;
}

export async function addRecord(formData: FormData) {
  const amount = parseAmount(String(formData.get("amount") ?? "0"));
  const category = String(formData.get("category") ?? "未分类").trim();
  const note = String(formData.get("note") ?? "").trim();
  const dateValue = String(formData.get("date") ?? "");
  const typeValue = String(formData.get("type") ?? "EXPENSE");
  const date = dateValue ? new Date(dateValue) : new Date();
  const type = typeValue === "INCOME" ? RecordType.INCOME : RecordType.EXPENSE;

  await prisma.record.create({
    data: {
      amount,
      category: category.length ? category : "未分类",
      note: note.length ? note : null,
      date,
      type
    }
  });

  revalidatePath("/");
}

export async function deleteRecord(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) {
    return;
  }

  await prisma.record.delete({
    where: { id }
  });

  revalidatePath("/");
}
