export default function Header({ title, total }: { title: string; total: number }) {
  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        {title}
      </h3>

      <p className="text-slate-600 dark:text-gray-400">
        <span className="font-medium">Total responses:</span>{" "}
        <span className="font-bold text-slate-900 dark:text-white">{total}</span>
      </p>
    </div>
  );
}
