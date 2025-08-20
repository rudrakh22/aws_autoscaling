import cluster from "cluster";
import os from 'os';
import {app} from "./index"

const CPU_COUNT=os.cpus().length;

if(cluster.isPrimary){
    console.log(`Master process is running with PID: ${process.pid}`);

    for(let i=0;i<CPU_COUNT;i++){
        cluster.fork();
    }
}else{
    app.listen(3000, () => {
        console.log(`Worker process is running with PID: ${process.pid}`);
    });

}