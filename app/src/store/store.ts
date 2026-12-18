import { combineReducers, configureStore } from '@reduxjs/toolkit';
import projectsReducer from '@/app/src/store/slices/projectsSlice';
import tagsReducer from '@/app/src/store/slices/tagsSlice';

const reducer = combineReducers({
    projects: projectsReducer,
    tags: tagsReducer,
});

export const makeStore = (preloadedState?: Partial<RootState>) => configureStore({ reducer, preloadedState });

export type RootState = ReturnType<typeof reducer>;
export type AppDispatch = ReturnType<typeof makeStore>['dispatch'];
