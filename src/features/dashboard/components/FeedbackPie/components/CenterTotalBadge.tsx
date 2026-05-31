// CenterTotalBadge.tsx
export default function CenterTotalBadge({ total }: { total: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
      <div className="w-32 h-32 rounded-full bg-gray-900/45 border border-gray-700/60 backdrop-blur-md flex flex-col items-center justify-center shadow-xl">
        <div className="text-gray-400 text-xs tracking-wide">TOTAL</div>
        <div className="text-white text-4xl font-black leading-none">
          {total}
        </div>
        <div className="text-gray-500 text-xs mt-1">responses</div>
      </div>
    </div>
  );
}
