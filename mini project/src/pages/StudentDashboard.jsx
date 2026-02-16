import React from 'react';
import { useSelector } from 'react-redux';
import {
    AlertCircle,
    CheckCircle2,
    Clock,
    TrendingUp
} from 'lucide-react';
import { cn } from '../utils/cn';
import Badge from '../components/Badge';

const StudentDashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const { issues } = useSelector((state) => state.issues);

    const stats = [
        { label: 'Total Issues', value: issues.length, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Pending', value: issues.filter(i => i.status === 'Pending').length, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
        { label: 'Resolved', value: issues.filter(i => i.status === 'Resolved').length, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Active', value: issues.filter(i => i.status === 'In Progress').length, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}!</h1>
                <p className="text-slate-500 dark:text-slate-400">Here's an overview of your reported issues.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800">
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

            <div className="rounded-xl bg-white shadow-sm dark:bg-slate-800 overflow-hidden">
                <div className="border-b border-slate-200 p-6 dark:border-slate-700">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Issues</h2>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-700">
                    {issues.length > 0 ? (
                        issues.slice(0, 5).map((issue) => (
                            <div key={issue.id} className="flex items-center justify-between p-6">
                                <div className="space-y-1">
                                    <p className="font-medium text-slate-900 dark:text-white">{issue.title}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{issue.category} • {issue.location}</p>
                                </div>
                                <Badge variant={
                                    issue.status === 'Resolved' ? 'success' :
                                        issue.status === 'In Progress' ? 'info' : 'warning'
                                }>
                                    {issue.status}
                                </Badge>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center">
                            <p className="text-slate-500 dark:text-slate-400">No issues reported yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
