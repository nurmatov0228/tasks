import { Download } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { exportUsers, type ExportFormat } from "../../lib/api/users.api";

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

export default function ExportUsersButton() {
  const [loading, setLoading] = useState(false);

  const btnClass = useMemo(
    () =>
      [
        "inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold",
        "bg-blue-600 text-white hover:bg-blue-500",
        "dark:bg-blue-600 dark:hover:bg-blue-500",
        "transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
      ].join(" "),
    []
  );

  const run = async (format: ExportFormat) => {
    const { blob, filename } = await exportUsers(format);
    downloadBlob(blob, filename);
  };

  const onExport = async () => {
    if (loading) return;
    setLoading(true);

    try {
      await run("xlsx");
      toast.success("Users exported (Excel)");
    } catch {
      try {
        await run("csv");
        toast.success("Users exported (CSV)");
      } catch {
        toast.error("Failed to export users");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onExport}
      disabled={loading}
      aria-busy={loading}
      className={btnClass}
      title="Download users"
    >
      <Download size={16} />
      {loading ? "Exporting..." : "Export"}
    </button>
  );
}
