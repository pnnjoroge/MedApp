import { CommonModule } from '@angular/common';
import { Component, Signal} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../patient-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-all-records',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './all-records.html',
  styleUrl: './all-records.css',
})
export class AllRecords {
 patients: Signal<any[]>;


  constructor(private patientService: PatientService) {
    this.patients = toSignal(this.patientService.patients, { initialValue: [] as any[] });
    this.patientService.loadPatients();
  }
    clickPatient(patient: any): void {
    this.patientService.selectPatient(patient);
  }

  countAssignedRooms(): number {
  return this.patientService.countAssignedRooms();
 }
  assignRoom(patient: any): void {
  this.patientService.assignRoom(patient);
 }
  availableRooms(): number {
    return this.patientService.availableRooms();
  }

  checkOut(patient: any): void {
  if (confirm(`Check out ${patient.name}?`)) {
    this.patientService.deletePatient(patient);
  }
}
}


