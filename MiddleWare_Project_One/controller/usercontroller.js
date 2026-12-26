const path=require("path");
const {logs}=require("/middleware/UserAgentTracker");
const Cat=["Postman","Thunder Client","Chrome Browser","Edge Browser","Curl","Other"];
function getAgentAnalytics(req,res){
   const count=Object.fromEntries(CATEGORIES.map((c)=>[c,0]));
   for (const item of logs){
    if(count[item.clientType]!==undefined){
        count[item.clientType]+=1;
    }else{
        count["Other"]+=1;
    }
   }
   res.json(count);
}
function getAnalyticsPage(req,res){
    res.sendFile(path.join(__dirname,"..","public","analytics.html"));
}
module.exports = { getUserAgentAnalytics, getAnalyticsPage };