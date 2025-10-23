import {Pool} from 'pg'

export const pool = new Pool({
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  database: process.env.PGDATABASE,
})

async function connectDb(){
    try {
        const result = await pool.query('select now() as ff')
        return result
        
    } catch (error) {
        throw error
    }
    // finally{
    //     console.log(process.env.PGUSER);

    // }
}

export {connectDb}