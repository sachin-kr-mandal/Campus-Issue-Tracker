import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { cn } from '../utils/cn';
import Badge from '../components/Badge';
import { Search, Filter, Calendar } from 'lucide-react';

const StudentIssueList = () => {
    const { issues } = useSelector((state) => state.issues);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Issues</h1>
                    <p className="text-slate-500 dark:text-slate-400">Track and manage your reported issues.</p>
                </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800 md:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search issues..."
                        className="h-10 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        className="h-10 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filteredIssues.length > 0 ? (
                    filteredIssues.map((issue) => (
                        <div key={issue.id} className={cn(
                            "group rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-800",
                            "border border-slate-100 dark:border-slate-700"
                        )}>
                            <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Badge variant={
                                            issue.status === 'Resolved' ? 'success' :
                                                issue.status === 'In Progress' ? 'info' : 'warning'
                                        }>
                                            {issue.status}
                                        </Badge>
                                        <span className="text-xs text-slate-400 capitalize">{issue.priority} Priority</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary-600">
                                        {issue.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                                        {issue.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{issue.category}</span>
                                    <span className="text-xs text-slate-400">{issue.location}</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-slate-400">
                                    <Calendar className="h-3 w-3" />
                                    {new Date(issue.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center">
                        <p className="text-slate-500 dark:text-slate-400">No issues found matching your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentIssueList;
