import {pool} from '../database/db.js'

export const getSavedQueries = async(req,res,next)=>{
    try {
        // throw new Error("errorrrr agaygadyg") 
        const result = await pool.query('select id,query_string from user_queries order by id desc')
        // console.log(result);
        // console.log(result?.rows);
        res.status(200).json({
            flag:1,
            flag_message :"success",
            data : result?.rows
        })
        
    } catch (error) {
        // throw new Error(error?.message)   
        next(error)     
        
    }

}
export const saveUserQueries = async(req,res,next)=>{
    try {
        // console.log(req?.body);
        
        const {queryString}= req?.body || {}
        // console.log(queryString);
        
        if(!queryString) {
             return res.status(400).json({
            flag:0,
            flag_message :"please enter queryString"
        })
        }
        const result = await pool.query(
    `insert into user_queries(query_string) 
    values ($1)`,
    [queryString]
)
        // console.log(result);
        res.status(200).json({
            flag:1,
            flag_message :"success"
        })
        
    } catch (error) {
        // throw new Error(error?.message)   
        next(error)     
        
    }

}