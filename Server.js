import Express from 'express'
import Website from './Routes/Website.js'

let Server = Express()

Server.use('/',Website)


Server.listen(3000,()=>{
    console.log('Server Started On http://localhost:3000')
})