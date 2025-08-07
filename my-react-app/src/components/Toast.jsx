// src/components/ToastList.jsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeToast } from "../features/toast/toastSlice";
import { X } from "lucide-react";

const ToastList = () => {
  const toasts = useSelector((state) => state.toast);
  const dispatch = useDispatch();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => dispatch(removeToast(toast.id)), 3000)
    );
    return () => timers.forEach(clearTimeout);
  }, [toasts, dispatch]);

  return (
    <div className="fixed top-5 right-5 space-y-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-2 p-4 rounded shadow-lg text-white ${
            toast.type === "error" ? "bg-red-500" : "bg-green-500"
          }`}
        >
          <span>{toast.message}</span>
          <button onClick={() => dispatch(removeToast(toast.id))}>
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastList;
