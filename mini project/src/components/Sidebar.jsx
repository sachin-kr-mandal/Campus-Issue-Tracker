import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import api from '../services/api';
import {
    LayoutDashboard,
    PlusCircle,
    ListTodo,
    LogOut,
    User,
    X
} from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout failed', error);
        }
        dispatch(logout());
        navigate('/login');
    };


    const menuItems = user?.role === 'admin' ? [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Manage Issues', path: '/admin/issues', icon: ListTodo },
    ] : [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'New Issue', path: '/dashboard/new-issue', icon: PlusCircle },
        { name: 'My Issues', path: '/dashboard/my-issues', icon: ListTodo },
    ];

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-20 bg-slate-900/50 backdrop-blur-sm lg:hidden"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-30 w-64 transform bg-white transition-transform duration-300 ease-in-out dark:bg-slate-800 lg:static lg:translate-x-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex h-full flex-col border-r border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between px-6 py-4">
                        <span className="text-xl font-bold text-primary-600">CampusTrack</span>
                        <button className="lg:hidden" onClick={toggleSidebar}>
                            <X className="h-6 w-6 text-slate-500" />
                        </button>
                    </div>

                    <div className="flex items-center px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                            <User className="h-6 w-6" />
                        </div>
                        <div className="ml-3 overflow-hidden">
                            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user?.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate capitalize">{user?.role}</p>
                        </div>
                    </div>

                    <nav className="flex-1 space-y-1 px-4 py-4">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                className={({ isActive }) => cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                                        : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700/50"
                                )}
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                            <LogOut className="h-5 w-5" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
