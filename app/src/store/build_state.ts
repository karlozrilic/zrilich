import { makeStore } from '@/app/src/store/store';
import { fetchProjects } from '@/app/src/store/slices/projectsSlice';
import { fetchTags } from '@/app/src/store/slices/tagsSlice';

// Runs at build time so visitors get the content in the HTML instead of fetching Firestore.
export async function getBuildState() {
    const store = makeStore();

    // never deploy a site with missing content
    const results = await Promise.all([store.dispatch(fetchProjects()), store.dispatch(fetchTags())]);
    const failed = results.filter(result => result.meta.requestStatus === 'rejected');
    if (failed.length) {
        throw new Error(`Build data failed: ${failed.map(result => result.type).join(', ')}`);
    }

    return store.getState();
}
