import { CommonModule } from '@angular/common';
import { Component, Signal} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../patient-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-intake',
   imports: [CommonModule, FormsModule],
  templateUrl: './intake.html',
  styleUrl: './intake.css',
})
export class Intake {
JSON = JSON;
patients: Signal<any[]>;

  toggleRoomAssignment(patient: any): void {
  patient.roomAssigned = !patient.roomAssigned;
}
  
invalidForm(): boolean {
  const p = this.newPatient;
  return (
    !Number(p.intakeNumber) ||
    !Number(p.age) ||
    !this.validDob() ||
    !String(p.illness)||
    !String(p.drugPrescription)
  );
}

validDob(): boolean {
  return /^\d{2}\/\d{2}\/\d{4}$/.test(this.newPatient.dateOfBirth ?? '');
}

newPatient = {
  intakeNumber: '',
  name: '',
  age: '',
  dateOfBirth: '',
  illness: '',
  drugPrescription: ''
};

constructor(private patientService: PatientService) {
  this.patients = toSignal(this.patientService.patients, { initialValue: [] as any[] });
  this.patientService.loadPatients();
}

 onAddPatient(): void {
  this.patientService.addPatient(this.newPatient, () => {
    this.newPatient =
     { intakeNumber: '',
       name: '', 
       age: '', 
       dateOfBirth: '', 
       illness: '', 
       drugPrescription: '' };
  });
}
}