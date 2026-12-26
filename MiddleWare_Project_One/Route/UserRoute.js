const express=require("express");
const router=express.Router();
const {getAnalytics,getAnalyticsPage}=require("/controller/usercontroller");
router.get('/user-agents',getAnalytics);
router.get('/',getAnalyticsPage);
module.exports=router