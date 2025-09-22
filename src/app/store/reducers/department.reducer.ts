import { createReducer, on } from '@ngrx/store';
import { Department } from '../../type/Department';
import * as DepartmentActions from '../actions/department.actions';

export interface DepartmentState {
    departments: Department[];
    error: any;
}

export const initialState: DepartmentState = {
    departments: [],
    error: null,
};

export const departmentReducer = createReducer(
    initialState,
    on(DepartmentActions.loadDepartmentsSuccess, (state, { departments }) => ({
        ...state,
        departments,
        error: null,
    })),
    on(DepartmentActions.loadDepartmentsFailure, (state, { error }) => ({
        ...state,
        error,
    }))
);
