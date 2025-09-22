import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DepartmentState } from '../reducers/department.reducer';

export const selectDepartmentState = createFeatureSelector<DepartmentState>('department');

export const selectAllDepartments = createSelector(
    selectDepartmentState,
    (state) => state.departments
);

export const selectDepartmentError = createSelector(
    selectDepartmentState,
    (state) => state.error
);
