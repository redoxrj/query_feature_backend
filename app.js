import express from 'express'
import cors from 'cors'
import queryFeatureRouter from './QueryFeature/queryFeature.router.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended :true}))

app.get('/',(req,res)=>{
    res.json({flag :1,flag_message :"working"})

})

app.use('/api/v1/queryFeature',queryFeatureRouter)

app.use((err,req,res,next)=>{
    console.log(err);
    return res.status(err?.errorCode || 500).json({
        flag :0,
        flag_message :'something went wrong',
        error_message :err?.message,
    })
})

export default app