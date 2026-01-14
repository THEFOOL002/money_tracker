import { prisma } from "@/lib/prisma";
import { addRecord, deleteRecord } from "@/app/actions";
import RecordsList from "@/app/components/RecordsList";
import ThemeToggle from "@/app/components/ThemeToggle";
import CategoryChart from "@/app/components/CategoryChart";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0
  }).format(value);
}

export default async function Home() {
  const records = await prisma.record.findMany({
    orderBy: { date: "desc" }
  });

  const income = records
    .filter((record) => record.type === "INCOME")
    .reduce((sum, record) => sum + record.amount, 0);
  const expense = records
    .filter((record) => record.type === "EXPENSE")
    .reduce((sum, record) => sum + record.amount, 0);
  const balance = income - expense;

  const categoryTotals = records
    .filter((record) => record.type === "EXPENSE")
    .reduce<Record<string, number>>((acc, record) => {
      acc[record.category] = (acc[record.category] ?? 0) + record.amount;
      return acc;
    }, {});

  const chartData = Object.entries(categoryTotals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  const recordData = records.map((record) => ({
    ...record,
    date: record.date.toISOString()
  }));

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
            Money Tracker
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            个人记账
          </h1>
        </div>
        <ThemeToggle />
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">总收入</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-600">
            {formatCurrency(income)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">总支出</p>
          <p className="mt-2 text-2xl font-semibold text-rose-500">
            {formatCurrency(expense)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">余额</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {formatCurrency(balance)}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          添加记录
        </h2>
        <form
          action={addRecord}
          className="mt-4 grid gap-4 md:grid-cols-[1.2fr_1fr_1fr_1fr_auto] md:items-end"
        >
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-500">金额</label>
            <input
              name="amount"
              type="number"
              min="0"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-500">类别</label>
            <input
              name="category"
              type="text"
              placeholder="餐饮/工资/交通"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-500">日期</label>
            <input
              name="date"
              type="date"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-500">类型</label>
            <select
              name="type"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="EXPENSE">支出</option>
              <option value="INCOME">收入</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-sm text-slate-500">备注</label>
            <input
              name="note"
              type="text"
              placeholder="如：本周采购"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            添加记录
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            记录列表
          </h2>
          <p className="text-sm text-slate-500">共 {records.length} 条</p>
        </div>
        {records.length ? (
          <RecordsList records={recordData} deleteAction={deleteRecord} />
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 p-10 text-center text-slate-500 dark:border-slate-700">
            暂无记录，开始添加第一笔收支吧。
          </div>
        )}
      </section>

      <CategoryChart data={chartData} />
    </main>
  );
}
