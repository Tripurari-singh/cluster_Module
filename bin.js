import cluster from "cluster";
import os from "os";
import { app } from "./index.js";


const totalCPUs = os.cpus().length;
const port = 3000;

if(cluster.isPrimary){

    console.log(`Number of CPUs ${totalCPUs}`)
    console.log(`Primary ${process.pid} is Running `)

    // Forking Logic
    for(let i = 0;i<totalCPUs ; i++){
            console.log("forked");
            cluster.fork();
    }

}else{
    app.listen(3000 , () => {
        console.log(`Listening on port ${port}`)
    })
}