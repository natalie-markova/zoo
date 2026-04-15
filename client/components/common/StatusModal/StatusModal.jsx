function StatusModal({ open, title, message, type = "info", onClose }) {
  if (!open) {
    return null;
  }

  const accentClass = type === "error" ? "bg-red-600" : "bg-zoo-primary";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4">
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className={`h-2 w-full ${accentClass}`} />
        <div className="p-6">
          <h3 className="text-xl font-semibold text-zoo-secondary">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-zoo-secondary/85">{message}</p>
          <div className="mt-6 flex justify-end">
            <button type="button" onClick={onClose} className="btn-primary">
              Понятно
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatusModal;
