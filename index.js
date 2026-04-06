import express from "express";

export const app = express();

app.get("/" , (req , res) => {
    res.json({
        message : "Get Endpoint"
    })
})

app.get("/pid" , (req , res) => {
    res.json({
        message : "Get Endpoint",
        processId : process.pid
    })
})

app.get("api/:n" , (req , res) => {
    let n = parseInt(req.params.n);

    if(n > 500000000000) n = 50000000000;

    let count = 0;
    for(let i = 0;i<n;i++){
        count += i;
    }

    res.json({
        message : `Final Count Is ${count}`,
        processId : process.pid
    })
})

