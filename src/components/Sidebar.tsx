import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../data.ts";

const Sidebar = () => {
    const [active, setActive] = useState("overview");

    return (
        <nav className="flex h-screen w-72 flex-col border-r border-slate-200 bg-slate-950 text-slate-100 shadow-2xl">
            <div className="px-6 py-8">
                <div className="mb-8 flex items-center gap-3">
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight">Sales HQ</h2>
                        <p className="text-sm text-slate-400">Global Devision</p>
                    </div>
                </div>

                <div className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Main
                </div>

                <ul className="flex flex-col gap-1.5">
                    {navItems.map((item) => {
                        const itemKey = item.title.toLowerCase();
                        const isActive = active === itemKey;

                        return (
                            <li key={item.title} onClick={() => setActive(itemKey)}>
                                <NavLink
                                    to={item.link}
                                    className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                        isActive
                                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                    }`}
                                >
                                    <span
                                        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                                            isActive ? "bg-white/15" : "bg-slate-800 group-hover:bg-slate-700"
                                        }`}
                                    >
                                        <item.icon className="h-4 w-4" />
                                    </span>
                                    <span>{item.title}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="mt-auto p-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                        Workspace
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-200">Weekly performance</p>
                </div>
            </div>
        </nav>
    );
};

export default Sidebar;