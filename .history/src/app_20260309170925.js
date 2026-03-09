const express = require('express');
const app = express();


app.use(express.json());


const notes = []

app.post('/notes', (req, res) => {
  const newNote = req.body;           
  notes.push(newNote);                

  res.status(201).json({
    message: "Note added successfully",
    note: newNote                       
  });
});

















































module.exports = app