import mysql from 'mysql2'
import  util  from 'util'

let database = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'root',
    database:'api'
})

    database.getConnection((err,coon)=>{
        if(err){
            console.log('Database Connection Declined')
            return
        }
        else{
            console.log('Database Connected Sucessfully')
            coon.release()
        }
    })

let promise = database.promise()

let query = promise.query.bind(promise)

export default query