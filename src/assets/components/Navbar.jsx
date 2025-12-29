import { FaSun, FaMoon } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="
      sticky top-0 z-[100] w-full 
      /* Light Mode: Milky White | Dark Mode: Deep Indigo-Zinc Mix */
      bg-white/80 dark:bg-[#09090b]/90
      backdrop-blur-xl 
      border-b border-zinc-200 dark:border-violet-500/20
      /* Dark mode mein ek halka sa violet glow niche ki taraf */
      dark:shadow-[0_4px_20px_-10px_rgba(124,58,237,0.3)]
      transition-all duration-500
    ">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex h-18 items-center justify-between">
          
          {/* 3D iTask LOGO */}
          <div className="flex items-center group cursor-pointer select-none">
            <div className="relative flex items-center">
              <div className="
                relative w-10 h-10 
                bg-gradient-to-br from-violet-600 to-fuchsia-600 
                rounded-xl flex items-center justify-center 
                text-white font-black text-2xl
                shadow-[4px_4px_0px_0px_rgba(76,29,149,1)] 
                dark:shadow-[3px_3px_0px_0px_rgba(139,92,246,0.5)]
                transform -rotate-6 group-hover:rotate-0 
                transition-all duration-300 z-10
                border border-white/20
              ">
                i
              </div>
              <span className="
                ml-[-6px] pl-6 pr-4 py-1.5
                /* Text background contrast */
                bg-zinc-100 dark:bg-violet-950/30 
                text-zinc-900 dark:text-violet-100
                text-xl font-bold tracking-tight
                rounded-r-2xl border border-zinc-200 dark:border-violet-500/30
                shadow-sm group-hover:translate-x-1 transition-transform
              ">
                Task
              </span>
            </div>
          </div>

          {/* THEME TOGGLE BUTTON */}
          <div className="flex items-center">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="
                p-2.5 rounded-2xl
                bg-white dark:bg-violet-900/20
                border border-zinc-200 dark:border-violet-500/40
                text-zinc-600 dark:text-violet-300
                hover:scale-110 hover:bg-violet-50 dark:hover:bg-violet-900/40
                transition-all duration-300
                active:scale-90
              "
            >
              {darkMode ? (
                <FaSun className="w-5 h-5 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]" />
              ) : (
                <FaMoon className="w-5 h-5 text-violet-600" />
              )}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;