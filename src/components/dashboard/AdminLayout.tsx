import React, { useState } from "react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navigationItems = [
  {
    id: "overview",
    name: "Overview",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
        />
      </svg>
    ),
  },
  {
    id: "products",
    name: "Products",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
  },
  {
    id: "orders",
    name: "Orders",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
  },
  {
    id: "pricing",
    name: "Pricing",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export function AdminLayout({ children }: AdminLayoutProps) {
  const [activeNav, setActiveNav] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(6,182,212,0.02)_25%,rgba(6,182,212,0.02)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.02)_75%,rgba(6,182,212,0.02)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />

      <div className="relative flex">
        <aside
          className={`
            fixed left-0 top-0 h-full bg-zinc-900/90 backdrop-blur-xl border-r border-cyan-500/30
            transition-all duration-300 z-30
            ${isSidebarOpen ? "w-64" : "w-20"}
          `}
        >
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className={`${isSidebarOpen ? "block" : "hidden"}`}>
                  <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                    AETHER
                  </h1>
                  <p className="text-xs text-zinc-500 mt-1">Commerce Engine</p>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 rounded-lg hover:bg-white/5 text-cyan-400 transition-colors"
                >
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isSidebarOpen ? "" : "rotate-180"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200 group
                    ${
                      activeNav === item.id
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/50"
                        : "text-zinc-400 hover:text-cyan-400 hover:bg-white/5"
                    }
                  `}
                >
                  <div
                    className={
                      activeNav === item.id ? "text-cyan-400" : "text-zinc-500"
                    }
                  >
                    {item.icon}
                  </div>
                  {isSidebarOpen && (
                    <span className="font-medium">{item.name}</span>
                  )}
                  {activeNav === item.id && isSidebarOpen && (
                    <div className="ml-auto w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  )}
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-white/10">
              <button
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg
                  text-zinc-400 hover:text-red-400 hover:bg-red-500/10
                  transition-all duration-200
                `}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                {isSidebarOpen && <span className="font-medium">Logout</span>}
              </button>
            </div>
          </div>
        </aside>

        <div
          className={`
            flex-1 transition-all duration-300
            ${isSidebarOpen ? "ml-64" : "ml-20"}
          `}
        >
          <header className="sticky top-0 z-20 bg-zinc-900/80 backdrop-blur-xl border-b border-cyan-500/30">
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {navigationItems.find((item) => item.id === activeNav)?.name}
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Manage your commerce engine
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-green-400 font-medium">
                    System Online
                  </span>
                </div>

                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
