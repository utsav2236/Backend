require('dotenv').config();
const app = require("./src/app");
const ConnectDb = require("./config/database");
const noteModel = require("./models/notes");

ConnectDb();

app.post("/notes",async (req,res)=>{
    const {title, description} = req.body;
    const note = await noteModel.create({
        title,description
    })
    res.status(201).json({
        message:"note created",
        note
    })
})

app.get("/notes",async (req,res)=>{
    const notes = await noteModel.find();

    res.status(200).json({
        message : "All notes",
        notes
    });
});

app.listen(3000,()=>{
    console.log("server runing on port 3000");
});