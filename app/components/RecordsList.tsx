"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { RecordType } from "@prisma/client";

export type RecordItem = {
  id: string;
  amount: number;
  category: string;
  note: string | null;
  date: string;
  type: RecordType;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(date));
}

export default function RecordsList({
  records,
  deleteAction
}: {
  records: RecordItem[];
  deleteAction: (formData: FormData) => Promise<void>;
}) {
  return (
    <div className="space-y-3">
      <AnimatePresence initial={false}>
        {records.map((record) => {
          const isIncome = record.type === "INCOME";
          return (
            <motion.div
              key={record.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {formatDate(record.date)}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {record.category}
                  </h3>
                  {record.note ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {record.note}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`text-lg font-semibold ${
                      isIncome ? "text-emerald-600" : "text-rose-500"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    ¥{record.amount}
                  </span>
                  <form action={deleteAction}>
                    <input type="hidden" name="id" value={record.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 transition hover:border-rose-400 hover:text-rose-500 dark:border-slate-700 dark:text-slate-300"
                    >
                      删除
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
