const express=require("express");
const app=express();
const {TrackAgent}=require("./middleware/UserAgentTracker");
const analyticsRoute=require("./Route/UserRoute");

app.use(TrackAgent);
app.use("/analytics",analyticsRoute);

app.listen(3000,()=>{
    console.log("This is running at 3000 port");
})