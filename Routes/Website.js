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

Website.get('/get_fruites',async(req,res)=>{
    
    let fruites_query = `select * from save_product`
   let [fruites] =  await query(fruites_query)

    res.status(200).json({
        success:true,
        message:'Request Accepted Sucessfully',
        data:fruites
        
    })
})


Website.delete('/delete_fruite/:id',async(req,res)=>{
    let id = req.params.id
    let fruite = `delete from save_product where pid=?` 
    let [product] = await query(fruite,[id])
    res.status(202).json({
        success:true,
        message:'Fruite Delete Sucessfully',
    })
})


Website.post('/save_trees',(req,res)=>{
    var {Tree_name}=req.body
    console.log('Tree Name Recived',Tree_name)
    res.status(200).json({
        success:true,
        message:'data Recived Sucessfully',
        data:Tree_name
    })
})



export default Website