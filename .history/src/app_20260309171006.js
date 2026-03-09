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




app.delete('/notes/:index', (req, res) => {
  const index = parseInt(req.params.index);   // important: convert to number

  if (index < 0 || index >= notes.length) {
    return res.status(404).json({
      message: "Note not found - invalid index"
    });
  }

  notes.splice(index, 1);   // remove item at that position

  res.status(200).json({
    message: "Note deleted successfully"
  });
});














































module.exports = app