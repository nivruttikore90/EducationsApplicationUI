import { Routes } from '@angular/router';
import { StudentComponent } from './student/student.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './auth.guard'; // Make sure this path is correct
import { LoginComponent } from './login/login.component';

// export const routes: Routes = [
//     { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
//     { path: 'students', component: StudentComponent, canActivate: [authGuard] },
//     // { path: '', redirectTo: '/dashboard', pathMatch: 'full' }, // Default route
//     { path: '**', redirectTo: '/dashboard' }, // Fallback route,
//     { path: '', redirectTo: 'login', pathMatch: 'full' },
//     { path: 'login', component: LoginComponent },
// ];


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full' // ensures exact match
    },
    {
        path: 'login',
        component: LoginComponent
    },
];
