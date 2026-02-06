const {nanoid}=require("nanoid");
const URL=require('../models/url');

const generatenewshortURl=async(req,res)=>{
    const body=req.body;
    if(!body.url) return res.status(400).json({err:"URL is Required"});
    const shortid=nanoid(8);
    await URL.create({ 
        ShortId:shortid,
        redirectURL: body.url,
        visitedHistory:[],
        createdBy:req.user._id
});
return res.render('home',{
    id:shortid,
})
}

const getRedirectURL=async(req,res)=>{
    const ShortId=req.params.ShortId;
    const entry=await URL.findOneAndUpdate({
        ShortId
    },
    { 
        $push:{
            visitHistory:{
                timestamp: Date.now()
            }
        }
    }
)
res.redirect(entry.redirectURL);
}

const getanalytics=async(req,res)=>{
    const ShortId=req.params.ShortId;
    const result=await URL.findOne({ShortId});
    return res.json({totalClicks:result.visitHistory.length,
        Analytics:result.visitHistory,
    })
}


module.exports={
    generatenewshortURl,
    getRedirectURL,
    getanalytics
}