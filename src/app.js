/*

-server create krna 
-server configure krna example app.use(express.json())*/

const express = require("express")

const app = express();/*server create hojata hai */
app.use(express.json())
const note = [
  {
    // "title":"test title 1",
    // "description": "test description 1"
  }
]

// Get Notes

app.get("/note", (req, res) => {
  //  res.send("hello world")
  res.send(note)
  
})
// Post Notes
app.post("/note", (req, res) => {
  note.push(req.body)
  console.log(note)
  console.log(req.body)
  res.send("note created")

  // console.log("note uploaded")

})

app.delete("/note/:index",(req,res)=>{
  console.log(req.params)//-->req.params gives an index
delete note[req.params.index];

  res.send(`note deleted`)
})
module.exports = app//server export kiya taaking server.js file jisme server start krte hai  wha bhejo start krne ke liye

