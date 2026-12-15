export interface Patient {
  intakeNumber: number;
  name: string;
  age: number;
  dateOfBirth: string;
  illness: string;
  drugPrescription: string;
}


// export interface Drug {
//   title: string;
//   dosage: string; // amount to take per day
// }

// patient example
// {
//   "intakeNumber": 1,
//   "name": "Jay",
//   "age": 38,
//   "dateOfBirth": "November 30, 1988",
//   "illness": "Broken hand",
//   "drugPrescription": "morphine"
// }