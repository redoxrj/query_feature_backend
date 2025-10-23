import dotenv from 'dotenv'
dotenv.config({
    path:"./.env"
})
import app from './app.js'
import {connectDb} from './database/db.js'

connectDb().then((value)=>{
    // console.log("value",value?.rows?.[0]?.ff);
    console.log('DB Connected successfully!');
     const port = process.env.PORT || 5000
    app.listen(port,()=>{
        console.log(`app listeing on port ${port}`);
        
    })

    
    
}).catch((error)=>{
    console.log("error",error);
    // console.log(error);

})

// if(5){
//     const port = process.env.PORT || 5000
//     app.listen(port,()=>{
//         console.log(`app listeing on port ${port}`);
        
//     })
// }
console.log("start");


