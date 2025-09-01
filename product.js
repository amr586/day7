import { readFileSync } from 'fs';

const getAllProducts=(req,res)=>{
    let products=readFileSync("./models/product.json","utf-8");
    products=JSON.parse(products);
    res.status(200).json(products);
}

export default{getAllProducts}
