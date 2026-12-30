# Patient Management App
### An Angular application for managing active patient intake, records, admission details, and room assignments, backed by an Node.js, Express and MongoDB API.

## 🛠️Tech Stack
#### •	Frontend: Angular (standalone components, signals), Tailwind CSS, RxJS
#### •	Backend: Node.js, Express
#### •	Database: MongoDB (patient collection)

## ✨Features
#### •	Patient onboarding: add a patient with intake number, name, age, date of birth (MM/DD/YYYY), illness, and drug prescription. The Add button stays disabled until the form is valid.
#### •	All patient records: list every active patient with a total count.
#### •	Individual patient record: view a patient's details and update their admission information (illness and prescription).
#### •	Room assignment: assign each patient a room from a fixed pool of 10, with live counts for rooms assigned and rooms available.
#### •	Check out: remove a patient from the system; totals and room counts update immediately.
