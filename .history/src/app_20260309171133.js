const express = require('express');
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array to store notes
const notes = []

app.post('/notes', (req, res) => {
  const newNote = req.body;           
  notes.push(newNote);                

  res.status(201).json({
    message: "Note added successfully",
    note: newNote                       
  });
});



app.get('/notes', (req, res) => {
  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes                        
  });
});



app.delete('/notes/:index', (req, res) => {
  const index = parseInt(req.params.index);   

  if (index < 0 || index >= notes.length) {
    return res.status(404).json({
      message: "Note not found - invalid index"
    });
  }

  notes.splice(index, 1);   

  res.status(200).json({
    message: "Note deleted successfully"
  });
});


app.patch('/notes/:index', (req, res) => {
  const index = parseInt(req.params.index);

  if (index < 0 || index >= notes.length) {
    return res.status(404).json({
      message: "Note not found - invalid index"
    });
  }

  const { description } = req.body;   

  if (description === undefined) {
    return res.status(400).json({
      message: "Please send 'description' field to update"
    });
  }

  notes[index].description = description;  

  res.status(200).json({
    message: "Note updated successfully",
    updatedNote: notes[index]             
  });
});











































module.exports = app