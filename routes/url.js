const express=require("express");
const {generatenewshortURl,getRedirectURL,getanalytics}=require('../controllers/url')

const router=express.Router();

router.post('/',generatenewshortURl);

router.get('/:ShortId',getRedirectURL);

router.get('/analytics/:ShortId', getanalytics)

module.exports=router;



