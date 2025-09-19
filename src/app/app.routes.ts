import { Routes } from '@angular/router';
import { StudentComponent } from './student/student.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [{ path: 'dashboard', component: DashboardComponent },
{ path: 'students', component: StudentComponent },
{ path: '', redirectTo: '/dashboard', pathMatch: 'full' }, // Default route
{ path: '**', redirectTo: '/dashboard' }, // Fallback route
];
