const  mongoose  = require("mongoose");

function ConnectDb(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("Database connected");
    })
}
module.exports = ConnectDb;
// ls0aNPFaawrjXe4L
