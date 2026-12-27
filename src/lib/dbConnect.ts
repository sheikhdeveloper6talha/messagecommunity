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
  const db =  await mongoose.connect(process.env.MONGOURI || '' , {})
connection.isConnection = db.connections[0].readyState
console.log("db is connected");

} catch (error) {
    console.log("db is connection faild" , error);
    
    process.exit(1)
}
} 
export default dbConnect