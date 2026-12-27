import { promises } from 'dns';
import { Connection } from './../../node_modules/mongodb/src/cmap/connection';
import mongoose from "mongoose";

type ConnectionObject = {
    isConnection? : Number
}

const connection : ConnectionObject = {}
async function dbConnect(): Promise<void> { 
if(connection.isConnection){
    console.log("already connected to database");
    return
}
try {
  const mongoDb =  await mongoose.connect(process.env.MONGOURI || '' , {})
} catch (error) {
    
}
} 