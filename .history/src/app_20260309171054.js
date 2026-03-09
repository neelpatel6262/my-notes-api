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














































module.exports = app