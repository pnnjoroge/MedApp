var express = require('express');
var app = express();
var MongoClient = require('mongodb').MongoClient;
var ObjectId = require('mongodb').ObjectId;
var response = require('./response.js');


app.use(express.json());

app.get('/getAllPatients', function(req, res){

  userDb.collection('patient').find().toArray().then(result => {
    res.send(response.success(result));
  })
})

app.get('/patient/:id', function(req, res){
  if(!ObjectId.isValid(req.params.id)){
    res.status(400);
    res.send(response.error('A valid _id is required.'));
    return;
  }
  userDb.collection('patient').findOne({_id: new ObjectId(req.params.id)}).then(result => {
    res.send(response.success(result));
  })
})


app.post('/addPatient', function(req, res){
  const patient = req.body;

  if(!patient || !patient.name || !patient.age || !patient.dateOfBirth || !patient.illness || !patient.drugPrescription)
  {
    res.status(400);
    res.send(response.error('All patient properties required. They cannot be empty'));
    return;
  }
    userDb.collection('patient').insertOne(patient).then(result => {
 
        res.send(response.success(result));
    })
  })


app.post('/deletePatient', function(req, res){
  const patient = req.body;

  if(!patient || !ObjectId.isValid(patient._id)){
    res.status(400);
    res.send(response.error('A valid _id is required.'));
    return;
  }
  
  userDb.collection('patient').deleteOne({_id: new ObjectId(patient._id)}).then(result => {
    if(result.deletedCount === 0){
    res.status(400);
    res.send(response.error('No patient was found with that _id'));
    return;
    }
    res.send(result);
  })
})


app.post('/updatePatient', function(req, res){
  const patient = req.body;


  if(!patient || !ObjectId.isValid(patient._id)){
    res.status(400);
    res.send(response.error('A valid _id is required.'));
    return;
  }

  if(!patient || !patient.name || !patient.age || !patient.dateOfBirth || !patient.illness || !patient.drugPrescription)
  {
    res.status(404);
    res.send(response.error('All patient properties required. They cannot be empty'));
    return;
  }
    patient._id = new ObjectId(patient._id);

    userDb.collection('patient').replaceOne({_id: patient._id}, patient).then(result => {
    if(result.matchedCount === 0){
      res.status(400);
      res.send(response.error('No patient was found with that _id'));
      return;
      }
      res.send(response.success(result));
    })
  })



app.listen(8080, function() {
  console.log('Starting API...');
  MongoClient.connect('mongodb://127.0.0.1:27017').then(connection => {
    userDb = connection.db('PatientsDatalibrary');
    console.log('API Connection to Patients library DB acquired!');

  })
});
