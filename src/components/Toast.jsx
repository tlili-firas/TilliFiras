import { useEffect } from "react";

// toast = { type: "success" | "error", message: string } or null
export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`toast toast--${toast.type}`} role={toast.type === "error" ? "alert" : "status"}>
      <span className="material-symbols-outlined toast__icon">
        {toast.type === "success" ? "check_circle" : "error"}
      </span>
      <span>{toast.message}</span>
      <button type="button" className="toast__close" aria-label="Dismiss" onClick={onClose}>
        <span className="material-symbols-outlined">close</span>
      </button>
    </div>
  );
}
