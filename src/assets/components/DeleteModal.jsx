import { useEffect } from "react";
import { AiOutlineExclamationCircle } from "react-icons/ai";

const DeleteModal = ({ onCancel, onConfirm }) => {
  /* ===================== EFFECTS ===================== */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onCancel]);

  return (
    <div
      className="
        fixed inset-0 z-[200]
        flex items-center justify-center p-6
        bg-zinc-950/60 backdrop-blur-sm
        animate-in fade-in duration-300
      "
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="
          /* Responsive width: Mobile pe small, Desktop pe max-sm */
          w-full max-w-[340px] sm:max-w-sm
          rounded-[2rem] p-6 sm:p-8
          bg-white dark:bg-zinc-900
          border border-zinc-200 dark:border-zinc-800
          shadow-2xl
          animate-in zoom-in-95 slide-in-from-bottom-4 duration-300
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* ICON + TEXT */}
        <div className="flex flex-col items-center text-center">
          <div className="
            w-14 h-14 sm:w-16 sm:h-16 mb-4 rounded-full
            flex items-center justify-center
            bg-red-50 dark:bg-red-900/20
            text-red-600 dark:text-red-500"
          >
            <AiOutlineExclamationCircle className="text-[32px] sm:text-[40px]" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
            Are you sure?
          </h2>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Do you really want to delete this task?
            <br className="hidden sm:block" />
            <span className="sm:inline"> This action cannot be undone.</span>
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-8 flex flex-col sm:flex-row gap-2 sm:gap-3">
          {/* Mobile pe ye button niche aayega agar hum order change nahi karte, 
              lekin humne flex-col rakha hai jo mobile pe natural hai */}
          <button
            onClick={onCancel}
            className="
              flex-1 order-2 sm:order-1 px-5 py-3 rounded-2xl font-semibold
              text-zinc-700 dark:text-zinc-300
              bg-zinc-100 dark:bg-zinc-800
              hover:bg-zinc-200 dark:hover:bg-zinc-700
              transition-all active:scale-95 text-sm sm:text-base
            "
          >
            No, Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
              flex-1 order-1 sm:order-2 px-5 py-3 rounded-2xl font-semibold
              text-white
              bg-red-500 hover:bg-red-600
              shadow-lg shadow-red-500/20
              transition-all active:scale-95 text-sm sm:text-base
            "
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;