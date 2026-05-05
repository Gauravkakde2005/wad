const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

/* -------------------------
a) Create Database: student
--------------------------*/
mongoose.connect("mongodb://127.0.0.1:27017/student")
.then(()=>console.log("MongoDB Connected"))
.catch((err)=>console.log(err));

/* -------------------------
b) Collection: studentmarks
--------------------------*/
const studentSchema = new mongoose.Schema({
    Name: String,
    Roll_No: Number,
    WAD_Marks: Number,
    CC_Marks: Number,
    DSBDA_Marks: Number,
    CNS_Marks: Number,
    AI_Marks: Number
});

const Student = mongoose.model("studentmarks", studentSchema);

/* -------------------------
c) Insert Array of Documents
--------------------------*/
app.get("/insert", async (req, res) => {

    await Student.insertMany([
        { Name: "Amit", Roll_No: 1, WAD_Marks: 25, CC_Marks: 22, DSBDA_Marks: 28, CNS_Marks: 30, AI_Marks: 27 },
        { Name: "Neha", Roll_No: 2, WAD_Marks: 20, CC_Marks: 18, DSBDA_Marks: 21, CNS_Marks: 25, AI_Marks: 23 },
        { Name: "Rahul", Roll_No: 3, WAD_Marks: 15, CC_Marks: 19, DSBDA_Marks: 10, CNS_Marks: 20, AI_Marks: 18 },
        { Name: "Sneha", Roll_No: 4, WAD_Marks: 30, CC_Marks: 28, DSBDA_Marks: 35, CNS_Marks: 32, AI_Marks: 31 }
    ]);

    res.send("Students inserted successfully");
});

/* -------------------------
d) Count + Display All (Table)
--------------------------*/
app.get("/students", async (req, res) => {

    const students = await Student.find();
    const count = await Student.countDocuments();

    let html = `
    <h2>Total Students: ${count}</h2>
    <table border="1">
    <tr>
        <th>Name</th>
        <th>Roll</th>
        <th>WAD</th>
        <th>CC</th>
        <th>DSBDA</th>
        <th>CNS</th>
        <th>AI</th>
    </tr>`;

    students.forEach(s => {
        html += `
        <tr>
            <td>${s.Name}</td>
            <td>${s.Roll_No}</td>
            <td>${s.WAD_Marks}</td>
            <td>${s.CC_Marks}</td>
            <td>${s.DSBDA_Marks}</td>
            <td>${s.CNS_Marks}</td>
            <td>${s.AI_Marks}</td>
        </tr>`;
    });

    html += "</table>";
    res.send(html);
});

/* -------------------------
e) >20 in DSBDA
--------------------------*/
app.get("/dsbda20", async (req, res) => {
    const data = await Student.find({ DSBDA_Marks: { $gt: 20 } });
    res.json(data.map(s => s.Name));
});

/* -------------------------
f) Update marks by +10
--------------------------*/
app.get("/update/:name", async (req, res) => {

    await Student.updateOne(
        { Name: req.params.name },
        {
            $inc: {
                WAD_Marks: 10,
                CC_Marks: 10,
                DSBDA_Marks: 10,
                CNS_Marks: 10,
                AI_Marks: 10
            }
        }
    );

    res.send("Marks updated");
});

/* -------------------------
g) >25 in ALL subjects
--------------------------*/
app.get("/above25", async (req, res) => {

    const data = await Student.find({
        WAD_Marks: { $gt: 25 },
        CC_Marks: { $gt: 25 },
        DSBDA_Marks: { $gt: 25 },
        CNS_Marks: { $gt: 25 },
        AI_Marks: { $gt: 25 }
    });

    res.json(data.map(s => s.Name));
});

/* -------------------------
h) <40 in Maths & Science
(Assume WAD = Maths, CNS = Science)
--------------------------*/
app.get("/less40", async (req, res) => {

    const data = await Student.find({
        WAD_Marks: { $lt: 40 },
        CNS_Marks: { $lt: 40 }
    });

    res.json(data.map(s => s.Name));
});

/* -------------------------
i) Delete student
--------------------------*/
app.get("/delete/:name", async (req, res) => {

    await Student.deleteOne({ Name: req.params.name });

    res.send("Student deleted");
});

/* -------------------------
j) Table already covered in /students
--------------------------*/

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});