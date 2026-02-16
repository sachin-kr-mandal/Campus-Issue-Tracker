import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addIssue } from '../store/issuesSlice';
import Button from '../components/Button';
import Input from '../components/Input';
import { Upload, X } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateIssue = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Classroom',
        location: '',
        priority: 'Medium',
    });
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const categories = ['Hostel', 'Classroom', 'Lab', 'Network', 'Water', 'Electricity'];
    const priorities = ['Low', 'Medium', 'High'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.location) {
            toast.error('Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            // Mock API post
            await new Promise(resolve => setTimeout(resolve, 1000));

            const newIssue = {
                ...formData,
                id: Math.random().toString(36).substr(2, 9),
                status: 'Pending',
                createdAt: new Date().toISOString(),
                image: image ? 'mock-image-url' : null,
            };

            dispatch(addIssue(newIssue));
            toast.success('Issue reported successfully!');
            navigate('/dashboard/my-issues');
        } catch (error) {
            toast.error('Failed to report issue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Report New Issue</h1>
                <p className="text-slate-500 dark:text-slate-400">Provide details about the campus issue you've encountered.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-white p-8 shadow-sm dark:bg-slate-800">
                <Input
                    label="Title *"
                    placeholder="Brief summary of the issue"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description *</label>
                    <textarea
                        className="flex min-h-[120px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-950 dark:placeholder:text-slate-400"
                        placeholder="Detailed explanation of the problem..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Category *</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-slate-700 dark:bg-slate-950"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <Input
                        label="Location *"
                        placeholder="e.g. Block A, Room 302"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                </div>

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Priority</label>
                    <div className="flex gap-4">
                        {priorities.map(p => (
                            <label key={p} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-slate-200 p-2 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700">
                                <input
                                    type="radio"
                                    name="priority"
                                    value={p}
                                    checked={formData.priority === p}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    className="text-primary-600"
                                />
                                <span className="text-sm text-slate-700 dark:text-slate-300">{p}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Attachment (Optional)</label>
                    <div className="mt-2 flex justify-center rounded-lg border-2 border-dashed border-slate-300 px-6 py-10 dark:border-slate-700">
                        {image ? (
                            <div className="relative group">
                                <div className="h-32 w-32 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                                    <Upload className="h-8 w-8 text-slate-400" />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setImage(null)}
                                    className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                                <p className="mt-2 text-sm text-center text-slate-500">Image selected</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                                <div className="mt-4 flex text-sm leading-6 text-slate-600 dark:text-slate-400">
                                    <label className="relative cursor-pointer rounded-md bg-white font-semibold text-primary-600 focus-within:outline-none hover:text-primary-500 dark:bg-slate-800">
                                        <span>Upload a file</span>
                                        <input type="file" className="sr-only" onChange={() => setImage(true)} />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs leading-5 text-slate-500">PNG, JPG up to 10MB</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-end gap-4 border-t border-slate-200 pt-6 dark:border-slate-700">
                    <Button variant="outline" type="button" onClick={() => navigate('/dashboard')}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={loading}>
                        Report Issue
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default CreateIssue;
