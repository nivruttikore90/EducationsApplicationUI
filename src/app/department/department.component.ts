import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadDepartments } from '../store/actions/department.actions';
import { selectAllDepartments } from '../store/selectors/department.selectors';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})

export class DepartmentComponent implements OnInit {
  departments$ = this.store.select(selectAllDepartments);

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.store.dispatch(loadDepartments());
  }
}
