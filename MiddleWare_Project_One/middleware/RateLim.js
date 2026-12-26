class TokenBucket{
    constructor(rate,cap){
        this.rate=rate;
        this.cap=cap;
        this.token=cap;
        this.last=Date.now();
    }
    allow(cost=1){
        const now=Date.now();
        const elapsed=(now-this.last)/1000;
        const token=Math.min(this.cap,this.token+elapsed*this.rate);
        this.last=now;
        if(this.token>=cost){
           this.tokens=-cost
           return{
            allowed:true,
            remaining: Math.floor(this.tokens),
            retryAfterSec: 0};}
        const missing=cost-this.tokens;
        return{
            allowed:false,
            remaining:0,
            retryAfterSec: Math.max(1, Math.ceil(missing / this.rate))
        };
    }}
class LeakyBucket{
    constructor(cap,leakRate){
        this.cap=cap;
        this.leakRate=leakRate;
        this.queue=[]
        setInterval(()=>{this.leak(),1000/this.leakRate})}
    addReq(reqID){
        if(this.queue.length>=this.capacity){
            return false;}
        this.queue.push(reqID);
        return true;}
    leak(){
        if(this.queue.length===0) return;
        const currReq=this.queue.shift();}}
  
class Fixed_Window_Counter{
    constructor(windowSize,reqLim){
        this.windowSize=windowSize;
        this.reqLim=reqLim;
        this.start=Date.now();
        this.counter=0;}
        allowRed(){
            if(Date.now()-this.start>=this.windowSize){
                this.counter=1;
                this.start=Date.now()
                return true;
            }
            else{
               if(this.counter>=this.reqLim){
                   console.log(this.windowSize-(Date.now()-this.start));
                   return false;
               }
               else{
                this.counter+=1;
                return true;
               }
            }
        }
}