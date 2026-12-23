import express from 'express'
import Fs from 'fs'

import query from '../Database/Database.js'
import { json } from 'body-parser'

let Website = express.Router()

Website.use(express.urlencoded({extended:true}))
Website.use(json())

Website.get('/',(req,res)=>{
    let name = 'pradip dongare'
    res.send(name)
})

Website.post('/save_product',async(req,res)=>{
    let {
        Product_name,
        Product_category,
        Product_price
    } = req.body

    console.log(Product_name)
    // res.send('Data Recived')

    let Save_product = `insert into save_product (Product_name,Product_category,Product_price) values(?,?,?)`
    await query(Save_product,[Product_name,Product_category,Product_price])

    res.status(201).json({
        success:true,
        message:'Data Recived Sucessfully',
        data:{
        Product_name,
        Product_category,
        Product_price
        }
    })
})

export default Website