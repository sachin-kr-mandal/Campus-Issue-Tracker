import React from 'react';
import { useSelector } from 'react-redux';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { LayoutDashboard, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '../utils/cn';

const AdminDashboard = () => {
    const { issues } = useSelector((state) => state.issues);

    // Stats
    const total = issues.length;
    const resolved = issues.filter(i => i.status === 'Resolved').length;
    const pending = issues.filter(i => i.status === 'Pending').length;
    const inProgress = issues.filter(i => i.status === 'In Progress').length;

    const stats = [
        { label: 'Total Issues', value: total, icon: LayoutDashboard, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Pending', value: pending, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
        { label: 'In Progress', value: inProgress, icon: AlertCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Resolved Today', value: resolved, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    ];

    // Logic for Charts
    const categoryData = issues.reduce((acc, curr) => {
        const found = acc.find(item => item.name === curr.category);
        if (found) found.value++;
        else acc.push({ name: curr.category, value: 1 });
        return acc;
    }, []);

    const statusData = [
        { name: 'Pending', value: pending },
        { name: 'In Progress', value: inProgress },
        { name: 'Resolved', value: resolved },
    ];

    const COLORS = ['#eab308', '#a855f7', '#22c55e'];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
                <p className="text-slate-500 dark:text-slate-400">Campus Issue Tracking Analytics</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-4">
                            <div className={cn("rounded-lg p-3", stat.bg)}>
                                <stat.icon className={cn("h-6 w-6", stat.color)} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                {/* Issues by Status */}
                <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800">
                    <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">Issues by Status</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Issues by Category */}
                <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800">
                    <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">Issues by Category</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: '#F8FAFC' }} />
                                <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
