import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    issues: [
        { id: '1', title: 'Water Leakage in Block B', description: 'Major leak in the ceiling of Room 204.', category: 'Water', location: 'Block B - 204', priority: 'High', status: 'Pending', createdAt: new Date().toISOString() },
        { id: '2', title: 'WiFi Connectivity Issues', description: 'Network is unstable in the main library area.', category: 'Network', location: 'Library', priority: 'Medium', status: 'In Progress', createdAt: new Date().toISOString() },
        { id: '3', title: 'Broken Light in Lab 3', description: 'Tube light flickers and needs replacement.', category: 'Electricity', location: 'Lab 3', priority: 'Low', status: 'Resolved', createdAt: new Date().toISOString() },
    ],
    loading: false,
    error: null,
    filters: {
        status: 'all',
        category: 'all',
        search: '',
    },
};

const issuesSlice = createSlice({
    name: 'issues',
    initialState,
    reducers: {
        setIssues: (state, action) => {
            state.issues = action.payload;
        },
        addIssue: (state, action) => {
            state.issues.unshift(action.payload);
        },
        updateIssue: (state, action) => {
            const index = state.issues.findIndex(i => i.id === action.payload.id);
            if (index !== -1) {
                state.issues[index] = action.payload;
            }
        },
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
});

export const { setIssues, addIssue, updateIssue, setFilters, setLoading, setError } = issuesSlice.actions;
export default issuesSlice.reducer;
