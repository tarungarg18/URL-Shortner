const express=require("express");
const path=require('path');
const {connectMongoDB}=require('./connection');
const URL=require('./models/url')
const cookieParser=require('cookie-parser');
const {checkforAuthentication,restrictTo}=require('./middlewares/auth');


const urlRoute=require('./routes/url');
const staticRoute=require('./routes/staticRouter');
const userRoute=require('./routes/user');

const PORT=8001;
const app=express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(checkforAuthentication);


app.set("view engine","ejs");
app.set('views',path.resolve('./views'));


connectMongoDB('mongodb://localhost:27017/short-url')
.then(()=>console.log('MongoDB Connected'))
.catch((err)=>console.log('Error',err));

 

app.use('/',staticRoute);
app.use('/url',restrictTo(["NORMAL","ADMIN"]),urlRoute);
app.use('/user',userRoute);



app.get("/test",async(req,res)=>{
    const allurl=await URL.find({});
    return res.render('home',{
        urls:allurl
    });
})






app.listen(PORT,()=>{
    console.log(`Server Started at Port: ${PORT}`);
})


