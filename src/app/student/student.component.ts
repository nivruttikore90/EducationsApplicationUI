
import { Component, OnInit, inject } from '@angular/core';
import { StudentService } from '../services/student.service';
import { Student } from '../type/Student';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms'; // Import ReactiveFormsModule

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [AsyncPipe, CommonModule, ReactiveFormsModule, HttpClientModule], // Include HttpClientModule
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css'],
})
export class StudentComponent implements OnInit {
  studentForm!: FormGroup;
  isModalVisible: boolean = false;
  isEditMode: boolean = false; // 
  editingStudentId: number | null = null; // Store the ID of the student being edited

  private studentService = inject(StudentService); // Injecting the StudentsService
  students$!: Observable<Student[]>; // Observable for students list

  constructor(private fb: FormBuilder, private apiService: StudentService) { }

  ngOnInit(): void {
    // Fetch the list of students when the component initializes
    this.students$ = this.studentService.getStudents();
    debugger;
    console.log('test', this.students$)

    // Initialize the reactive form
    this.studentForm = this.fb.group({
      Name: ['', [Validators.required]],
      Address: ['', [Validators.required]],
      Email: ['', [Validators.required, Validators.email]],
      PhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], // Assuming phone is a 10-digit number
    });
  }

  closeModal(): void {
    this.isModalVisible = false; // Hide the modal
    this.studentForm.reset(); // Reset the form to clear inputs
  }

  // saveModal(): void {
  //   debugger;
  //   console.log(this.studentForm);
  //   if (this.studentForm.valid) {
  //     debugger;
  //           // Call the save API via the service
  //     const formData = this.studentForm.value;

  //     this.apiService.saveData(formData).subscribe(
  //       (response) => {
  //         // Handle successful response
  //         console.log('Data saved successfully', response);
  //         alert('Student added successfully!');
  //         this.closeModal(); // Close the modal after saving
  //         this.students$ = this.studentService.getStudents(); // Refresh the students list
  //       },
  //       (error) => {
  //         // Handle error response
  //         console.error('Error saving data', error);
  //         alert('Error occurred while saving the student.');
  //       }
  //     );
  //   } else {
  //     console.log('Form is invalid');
  //     alert('Please fill all required fields correctly.');
  //   }
  // }

  saveModal(): void {
    debugger;
    if (this.studentForm.valid) {
      const formData = this.studentForm.value;

      if (this.isEditMode && this.editingStudentId !== null) {
        // Edit Mode: Update the student
        this.apiService.updateStudent(this.editingStudentId, formData).subscribe(
          (response) => {
            console.log('Data updated successfully', response);
            alert('Student updated successfully!');
            this.closeModal();
            this.students$ = this.studentService.getStudents(); // Refresh the students list
          },
          (error) => {
            console.error('Error updating data', error);
            alert('Error occurred while updating the student.');
          }
        );
      } else {
        // Add Mode: Create a new student
        this.apiService.saveData(formData).subscribe(
          (response) => {
            console.log('Data saved successfully', response);
            alert('Student added successfully!');
            this.closeModal();
            this.students$ = this.studentService.getStudents(); // Refresh the students list
          },
          (error) => {
            console.error('Error saving data', error);
            alert('Error occurred while saving the student.');
          }
        );
      }
    } else {
      console.log('Form is invalid');
      alert('Please fill all required fields correctly.');
    }
  }

  editStudent(student: Student): void {
    this.openModal(student); // Open the modal in edit mode
  }

  openModal(student?: Student): void {
    debugger;
    if (student) {
      // Edit Mode: Populate the form with existing data
      this.isEditMode = true;
      this.editingStudentId = student.id;
      this.studentForm.patchValue({
        Name: student.name,
        Address: student.address,
        Email: student.email,
        PhoneNumber: student.phoneNumber,
      });
    } else {
      // Add Mode: Clear the form
      this.isEditMode = false;
      this.editingStudentId = null;
      this.studentForm.reset();
    }
    this.isModalVisible = true; // Show the modal
  }
}