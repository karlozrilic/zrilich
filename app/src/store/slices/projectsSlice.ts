import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { loadFirestore } from '@/lib/load_firestore';
import type { Timestamp } from 'firebase/firestore';
import { ProjectWithTime } from '@/app/src/interfaces/project/project_with_time';
import { FirebaseError } from 'firebase/app';
import { PRIVATE_TAG, readTags } from '@/helpers/tags';

interface ProjectState {
    data: Project[];
    loading: boolean;
    loaded: boolean;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
};

const initialState: ProjectState = {
    data: [],
    loading: false,
    loaded: false,
    status: 'idle',
    error: null,
};

export const fetchProjects = createAsyncThunk('project/fetchProjects', async () => {
    const { db, collection, getDocs, orderBy, query } = await loadFirestore();
    let projectsData: Project[] = [];

    try {
        const projectsSnapshot = await getDocs(query(collection(db, 'projects'), orderBy('order_no', 'asc')));
        // filtered here because where('show') + orderBy('order_no') would need a composite index
        projectsData = projectsSnapshot.docs.filter(doc => doc.data().show === true).map(doc => {
            const data = doc.data() as
                Omit<Project, 'updated'> & 
                {
                    updated: Timestamp;
                };

            return {
                ...data,
                tags: readTags(data.tags),
                updated: data.updated.toDate().toISOString(),
                id: doc.ref.id
            } as Project;
        });
    } catch (error: unknown) {
        if (error instanceof FirebaseError) {
            console.error("FIRESTORE QUERY FAILED");
            console.error("code:", error.code);
            console.error("message:", error.message);
        } else if (error instanceof Error) {
            console.error("UNKNOWN ERROR");
            console.error("name:", error.name);
            console.error("message:", error.message);
        } else {
            console.error("NON-ERROR THROWN:", error);
        }
        throw error;
    }
    
    return projectsData;
});

const projectsSlice = createSlice({
    name: 'projects',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchProjects.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.status = 'loading';
        })
        .addCase(fetchProjects.fulfilled, (state, action: PayloadAction<Project[]>) => {
            state.loading = false;
            state.loaded = true;
            state.status = 'succeeded';
            state.data = action.payload;
        })
        .addCase(fetchProjects.rejected, (state, action) => {
            state.loading = false;
            state.status = 'failed';
            state.error = action.error.message || 'Failed to fetch projects';
        });
    },
});

// the shared Firestore collection also holds work projects, this site only shows its own
export function ownProjects(data: Project[]) {
    return data.filter(project => project.tags.includes(PRIVATE_TAG));
}

export default projectsSlice.reducer;