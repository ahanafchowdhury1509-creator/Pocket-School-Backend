const express=require("express");
logs=[]
function classify(ua=""){
      const ag=String(ua).toLowerCase();
      if (ag.includes("edge/") || ag.includes("edg/")) return "edge browser";
      if(ag.includes("postmanruntime")) return "Postman";
      if(ag.includes("thunder client")) return "Thunder Client";
      if(ag.includes("chrome/")) return "Chrome Browser";
      if(ag.includes("curl/")) return "Curl"
      return "other";
}
function TrackAgent(req,res,next){
    rawUa=req.headers['user-agent']||"unknown";
    clientType=classify(rawUa);
    const entry={
        timestamp:new Date().toISOString(),
        path: req.originalUrl,
        clientType,
        rawUa,
        blocked:false
    };
    req.clientInfo=entry
    logs.push(entry);
    next();}
module.exports={TrackAgent,logs};