const express=require("express");
const router=express.Router();
const {getAgentAnalytics,getAnalyticsPage}=require("../controller/usercontroller");
router.get('/user-agents',getAgentAnalytics);
router.get('/',getAnalyticsPage);
module.exports=router