import { CommonModule } from '@angular/common';
import { Component, effect, inject, input, Signal} from '@angular/core';
import { RouterLink} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../patient-service';
import { toSignal } from '@angular/core/rxjs-interop';



@Component({
  selector: 'app-patient-records',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './patient-records.html',
  styleUrl: './patient-records.css',
})
export class PatientRecords {
  private patientService = inject(PatientService);

newUpdates = {
  illness: '',
  drugPrescription: ''
};

  intakeNumber = input<string>();   // filled from /patientRecord/:intakeNumber
  patient: Signal<any | null> = toSignal(this.patientService.selectedPatient, { initialValue: null });

  constructor() {
    effect(() => {
      const id = this.intakeNumber();
      if (id) this.patientService.loadPatient(id);
    });
  }

  save(patient: any): void{
    this.patientService.updatePatient(patient);

    this.newUpdates = {
      illness: '',
      drugPrescription: '',
    };
  }
}

