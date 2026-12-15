import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private _patients = new BehaviorSubject<any[]>([]);
  private _selectedPatient = new BehaviorSubject<any | null>(null);
  public readonly patients = this._patients.asObservable();
  public readonly selectedPatient = this._selectedPatient.asObservable();

  constructor(private http: HttpClient) {}

  loadPatients(): void {
    this.http.get('/api/getAllPatients').subscribe((response: any) => {
      this._patients.next(response.result || []);
    });
  }

  addPatient(newPatient: any, onSuccess?: () => void): void {
  this.http.post('/api/addPatient', newPatient).subscribe({
    next: (response: any) => {
      console.log('Added:', response.result);
      alert('Patient added successfully!');
      this.loadPatients();
      onSuccess?.();
    },
      error: (err) => {
        console.error('Error adding patient:', err.error?.message || err);
        alert('Failed to add patient: ' + (err.error?.message || 'Unknown error'));
      },
    });
  }

  loadPatient(intakeNumber: string | number): void {
  this._selectedPatient.next(null);
  this.http.get('/api/getAllPatients').subscribe({
    next: (response: any) => {
      const list = response.result || [];
      this._patients.next(list);
      const match = list.find((p: any) => String(p.intakeNumber) === String(intakeNumber));
      this._selectedPatient.next(match ?? null);
    },
    error: () => this._selectedPatient.next(null),
  });
}

  selectPatient(patient: any | null): void {
    this._selectedPatient.next(patient);
}
  updatePatient(patient: any): void {
  this.http.post('/api/updatePatient', patient).subscribe({
    next: (res: any) => {
      if (res.result?.modified === false) {
        alert('No changes to save');
        return;
      }
    this._selectedPatient.next({ ...patient });
      alert('Patient updated successfully!');
      this.loadPatients();
    },
    error: (err) => {
      console.error('Error updating patient:', err.error?.message || err);
      alert('Failed to update patient: ' + (err.error?.message || 'Unknown error'));
    },
  });
}

readonly allRooms = 10;
 availableRooms(): number {
  return this.allRooms - this.countAssignedRooms();
}
  countAssignedRooms(): number {
    let count = 0;
    for (const p of this._patients.value) {
      if (p.roomNumber != null) count++;
    }
    return count;
  }

  assignRoom(patient: any): void {
  if (patient.roomNumber != null) 
    return; 

  if (this.availableRooms() === 1) {
    alert('Only 1 more rooms available.');
    return;
  }
  let roomNumber = 1;
  while (this._patients.value.some(p => p.roomNumber === roomNumber)) roomNumber++;

   this.http.post('/api/updatePatient', { ...patient, roomNumber }).subscribe({
    next: () => {
      this.loadPatients();
    },
 });
}
  deletePatient(patient: any): void {
    this.http.post('/api/deletePatient', { _id: patient._id }).subscribe({
      next: () => {
        this._patients.next(this._patients.value.filter(p => p._id !== patient._id));
        if (this._selectedPatient.value?._id === patient._id) {
          this._selectedPatient.next(null);
        }
        alert('Patient checked out.');
      }
    });
  }

}