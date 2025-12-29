import { FaEdit, FaGripVertical } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

const TodoItem = ({
  item,
  onEdit,
  onDelete,
  onToggle,
  editId,
  editText,
  setEditText,
  saveEdit,
}) => {
  const isEditing = editId === item.id;
  const isCompleted = item.isCompleted;

  return (
    <div
      className="
        flex items-center justify-between gap-2 md:gap-3
        p-3 md:p-4 rounded-2xl
        bg-white dark:bg-zinc-900/50 
        border border-zinc-200 dark:border-zinc-800
        shadow-sm hover:shadow-md
        transition-all duration-200
        /* Mobile par width manage karne ke liye */
        w-full overflow-hidden
      "
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
        {/* Drag Handle: Tablet/Desktop par hi dikhega */}
        <span className="hidden sm:block text-zinc-400 dark:text-zinc-600 cursor-grab shrink-0">
          <FaGripVertical size={14} />
        </span>

        {/* Checkbox: Shrink hone se bachane ke liye shrink-0 */}
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(item.id)}
          className="w-5 h-5 md:w-6 md:h-6 accent-violet-600 cursor-pointer shrink-0"
        />

        {/* Text / Edit Input */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              autoFocus
              className="
                w-full bg-transparent
                border-b-2 border-violet-500
                focus:outline-none
                py-1 font-medium text-sm md:text-base
                text-zinc-800 dark:text-zinc-100
              "
            />
          ) : (
            <p
              className={`
                /* truncate aur overflow-hidden se text bahar nahi jayega */
                truncate text-sm md:text-base font-medium
                transition-all duration-300
                ${
                  isCompleted
                    ? "line-through text-zinc-400 dark:text-zinc-500"
                    : "text-zinc-800 dark:text-zinc-100"
                }
              `}
            >
              {item.todo}
            </p>
          )}
        </div>
      </div>

      {/* RIGHT SECTION: Buttons */}
      <div className="flex gap-1.5 md:gap-2 shrink-0">
        <button
          onClick={() => onEdit(item)}
          className="
            p-2 md:p-2.5 rounded-xl
            text-violet-600 dark:text-violet-400
            bg-violet-50 dark:bg-violet-900/20
            hover:bg-violet-600 hover:text-white
            transition-all duration-200
            active:scale-90
          "
        >
          <FaEdit className="w-4 h-4 md:w-[18px] md:h-[18px]" />
        </button>

        <button
          onClick={() => onDelete(item.id)}
          className="
            p-2 md:p-2.5 rounded-xl
            text-red-600 dark:text-red-400
            bg-red-50 dark:bg-red-900/20
            hover:bg-red-600 hover:text-white
            transition-all duration-200
            active:scale-90
          "
        >
          <AiFillDelete className="w-4 h-4 md:w-[18px] md:h-[18px]" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;