import os from "os";
import cluster from "cluster";

if(cluster.isPrimary){

    console.log("Master Process Is Running" , process.pid);

    const totalCPUs = os.cpus().length;

    // Creating Multiple Proceses
    for(let i = 0;i<totalCPUs;i++){
        cluster.fork();
    }
}
else{
    // Compute Intensive Task


    // Process Started
    console.log("Process Started  : " + process.pid);
    let sum = 0;
    for(let i = 0;i<1e8;i++){
        sum += i;
    }

    console.log(` Process ${process.pid} Finished the calculation  Total sum = ${sum}`)
}

