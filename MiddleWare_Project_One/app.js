const express=require("express");
const app=express();
const {TrackAgent}=require("/middleware/userAgentTracker");
const analyticsRoute=require("/Routes/UserRoute");


app.use(express.json());
app.use(TrackAgent);
app.use("/analytics",analyticsRoute);

app.listen(3000,()=>{
    console.log("This is running at 3000 port");
})