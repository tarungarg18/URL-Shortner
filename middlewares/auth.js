const {getUser}=require('../service/auth');

const checkforAuthentication=(req,res,next)=>{
    const tokencookie=req.cookies?.token;
    req.user=null;
    // if(!authorizationHeaderValue || !authorizationHeaderValue.startsWith('Bearer')) return next();
    if(!tokencookie) return next();
    // const token=authorizationHeaderValue.split('Bearer ')[1];
    const token=tokencookie;
    const user=getUser(token);

    req.user=user;
    return next();
}

const restrictTo=(roles)=>{
    return function(req,res,next){
        if(!req.user) return res.redirect('/login');

        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");

        return next()
    }
}



module.exports={
    checkforAuthentication,
    restrictTo,
}