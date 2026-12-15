import { Routes } from '@angular/router';
import { HomeCard } from './home-card/home-card';
import { About } from './about/about';
import { Intake } from './intake/intake';
import { ErrorPage } from './error-page/error-page';
import { AllRecords } from './all-records/all-records';
import { PatientRecords } from './all-records/patient-records/patient-records';


export const routes: Routes = [
    { path: '',
    component: HomeCard },

    { path: 'home',
    component: HomeCard },

  { path: 'about',
    component: About},

  { path: 'intake',
    component: Intake},

    { path: 'records', 
    component: AllRecords},

    { path: 'patientRecord/:intakeNumber', 
    component: PatientRecords},

  { path: '**', 
    component: ErrorPage}
];
