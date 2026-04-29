import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Signal to store students
  students = signal<Student[]>([]);

  studentForm: FormGroup;
  isEditMode = false;
  editStudentId: number | null = null;

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
    });
  }

  // Save (Add or Update)
  saveStudent() {
    if (this.studentForm.invalid) return;

    const formValue = this.studentForm.value;

    if (this.isEditMode && this.editStudentId !== null) {
      // Update student
      this.students.update((students) =>
        students.map((s) => (s.id === this.editStudentId ? { ...s, ...formValue } : s)),
      );
    } else {
      // Add new student
      const newStudent: Student = {
        id: Date.now(),
        ...formValue,
      };
      this.students.update((students) => [...students, newStudent]);
    }

    this.resetForm();
  }

  // Edit student
  editStudent(student: Student) {
    this.studentForm.patchValue(student);
    this.isEditMode = true;
    this.editStudentId = student.id;
  }

  // Delete student
  deleteStudent(id: number) {
    this.students.update((students) => students.filter((s) => s.id !== id));
  }

  // Reset form
  resetForm() {
    this.studentForm.reset();
    this.isEditMode = false;
    this.editStudentId = null;
  }
}
