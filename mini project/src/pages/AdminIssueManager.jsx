import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateIssue } from '../store/issuesSlice';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { cn } from '../utils/cn';
import { Search, MoreVertical, Edit2, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminIssueManager = () => {
    const { issues } = useSelector((state) => state.issues);
    const dispatch = useDispatch();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    const categories = ['all', 'Hostel', 'Classroom', 'Lab', 'Network', 'Water', 'Electricity'];

    const handleStatusChange = (id, newStatus) => {
        const issue = issues.find(i => i.id === id);
        if (issue) {
            dispatch(updateIssue({ ...issue, status: newStatus }));
            toast.success(`Status updated to ${newStatus}`);
        }
    };

    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            issue.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || issue.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Issue Management</h1>
                <p className="text-slate-500 dark:text-slate-400">Review and update reported campus issues.</p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800 md:flex-row md:items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by title or location..."
                        className="h-10 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    className="h-10 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm focus:border-primary-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                >
                    {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
                </select>
            </div>

            <div className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-slate-800">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:border-slate-700 dark:bg-slate-900/50">
                            <tr>
                                <th className="px-6 py-4">Issue Details</th>
                                <th className="px-6 py-4">Category/Location</th>
                                <th className="px-6 py-4">Priority</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredIssues.map((issue) => (
                                <tr key={issue.id} className={cn(
                                    "hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                                )}>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <p className="font-medium text-slate-900 dark:text-white">{issue.title}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">ID: {issue.id}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <p className="text-slate-900 dark:text-white">{issue.category}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{issue.location}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={
                                            issue.priority === 'High' ? 'danger' :
                                                issue.priority === 'Medium' ? 'warning' : 'default'
                                        }>
                                            {issue.priority}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 border-none">
                                        <Badge variant={
                                            issue.status === 'Resolved' ? 'success' :
                                                issue.status === 'In Progress' ? 'info' : 'warning'
                                        }>
                                            {issue.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {issue.status !== 'In Progress' && issue.status !== 'Resolved' && (
                                                <Button size="sm" variant="outline" onClick={() => handleStatusChange(issue.id, 'In Progress')}>
                                                    Start
                                                </Button>
                                            )}
                                            {issue.status !== 'Resolved' && (
                                                <Button size="sm" variant="primary" onClick={() => handleStatusChange(issue.id, 'Resolved')}>
                                                    Resolve
                                                </Button>
                                            )}
                                            <Button size="sm" variant="outline" className="px-2">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredIssues.length === 0 && (
                    <div className="p-12 text-center text-slate-500">No issues found.</div>
                )}
            </div>
        </div>
    );
};

export default AdminIssueManager;
