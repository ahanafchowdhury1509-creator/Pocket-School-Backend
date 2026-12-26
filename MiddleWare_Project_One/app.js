const express=require("express");
const app=express();
list=[]
app.use(express.json());
app.get("/app/:id",(req,res)=>{
    this.id=req.params.id;
    this.agent=req.headers["user-agent"];
    list.push(this.agent);
   

}

)

app.listen(3000,()=>{
    console.log("This is running at 3000 port");
})