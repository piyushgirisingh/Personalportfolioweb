export function Divider() {
  return (
    <div
      className="flex items-center justify-center gap-4 mb-16"
      aria-hidden="true"
      data-reveal="heading"
    >
      <div className="w-16 h-0.5 bg-black"></div>
      <div className="flex gap-1">
        <div className="w-2 h-2 border border-black rotate-45"></div>
        <div className="w-2 h-2 border border-black rotate-45"></div>
        <div className="w-2 h-2 border border-black rotate-45"></div>
      </div>
      <div className="w-16 h-0.5 bg-black"></div>
    </div>
  );
}
