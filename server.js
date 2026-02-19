let mongoose = require("mongoose");
let express = require("express");
let cors = require("cors");
let multer = require("multer");
let jwt = require("jsonwebtoken");
let bcrypt = require("bcrypt");
let app = express();
let dotenv = require("dotenv");
const path = require('path');
dotenv.config();
app.use(cors());
app.use(express.json());


app.use("/Profilepics", express.static("Profilepics"));
app.use(express.static(path.join(__dirname, "client/build")));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "Profilepics");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage: storage });
let kabaddischema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  email: String,
  password: String,
  age: Number,
  profile: String,
});
let user = new mongoose.model("bahuu", kabaddischema, "cricketersData");

app.patch('/update',upload.single("profile"),async(req,res)=>{
console.log(req.body);
try {
     if(req.body.firstname.trim().length>0){
await user.updateMany({email:req.body.email},
    {firstname:req.body.firstname})
    }
    if(req.body.lastname.trim().length>0){
await user.updateMany({email:req.body.email},
    {lastname:req.body.lastname})
    }
    if(req.body.password.trim().length>0){
        let bcryptpassword = await bcrypt.hash(req.body.password, 10);
await user.updateMany({email:req.body.email},
    {password:bcryptpassword})
    }
    if(req.body.age>0){
await user.updateMany({email:req.body.email},
    {age:req.body.age})
    }
      if(req.file){
await user.updateMany({email:req.body.email},
    {file:req.file.filename})
    }
    res.json({status:"success",msg:"userdetails are updated"})  
} catch (error) {
    res.json({status:"unsuccess",msg:"userdetails are not  updated"}) 
}
 
})
app.post("/validate", upload.none(), async (req, res) => {
  let decoded = jwt.verify(req.body.token, "chepanu");
  let gettingData = await user.find().and([{ email: decoded.email }]);
  if (gettingData.length > 0) {
      let userDetails = {
        firstname: gettingData[0].firstname,
        lastname: gettingData[0].lastname,
        email: gettingData[0].email,
        age: gettingData[0].age,
        profile: gettingData[0].profile,
      };
       res.json({
  status: "success",
  msg: "credientials are correct",
  data: userDetails
});
  } else {
    res.json({ msg: "email is not exist" });
  }
});
app.post("/login", upload.none(), async (req, res) => {
  let gettingData = await user.find().and([{ email: req.body.email }]);
  if (gettingData.length > 0) {
    let comparingpassword = await bcrypt.compare(
      req.body.password,
      gettingData[0].password,
    );
    let token = jwt.sign(
      { email: req.body.email},
      "chepanu",
    );
    if (comparingpassword === true) {
      let userDetails = {
        firstname: gettingData[0].firstname,
        lastname: gettingData[0].lastname,
        email: gettingData[0].email,
        age: gettingData[0].age,
        profile: gettingData[0].profile,
        token: token,
      };
      res.json({
        status: "success",
        msg: "cridentials are correct",
        data: userDetails,
      });
    } else {
      res.json({ msg: "password is wrong" });
    }
  } else {
    res.json({ msg: "email is not exist" });
  }
});
app.post("/signup", upload.single("profile"), async (req, res) => {
  let bcryptpassword = await bcrypt.hash(req.body.password, 10);
  try {
    let kabaddisdata = new user({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      email: req.body.email,
      password: bcryptpassword,
      age: req.body.age,
      profile: req.file.filename,
    });
    await kabaddisdata.save();
    console.log(kabaddisdata);
    console.log("data is inserted");
    res.json({ msg: "data is inserted" });
  } catch (error) {
    console.log("data is not inserted");
    res.json({ msg: "data is not inserted" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
let connectTodatabase = async () => {
  try {
    await mongoose.connect(
      process.env.MDBURL,
    );
    console.log("database is connected");
  } catch (error) {
    console.log("unable to connect");
  }
};
connectTodatabase();
