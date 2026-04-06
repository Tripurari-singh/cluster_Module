
import cluster from "cluster";
import os from "os";
import { app } from "./index.js";

const totalCPUs = os.cpus().length;
const port = 3000;

if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} is running`);
    console.log(`Forking ${totalCPUs} workers...`);

    for (let i = 0; i < totalCPUs; i++) {
        cluster.fork();
    }

} else {
    app.listen(port, () => {
        console.log(`Worker ${process.pid} listening on port ${port}`);
    });
}