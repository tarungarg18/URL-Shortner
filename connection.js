const mongoose=require("mongoose");

const connectMongoDB=async(link)=>{
    return mongoose.connect(link);
}

module.exports={
    connectMongoDB
}


