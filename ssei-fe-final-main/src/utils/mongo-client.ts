import { MongoClient } from "mongodb";
const dburi = process.env.MONGODB_URI??'mongodb://admin:Mango~1909@mongodb';


const options = {
};
let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  //@ts-expect-error ignoring types
  if (!global._mongoClientPromise) {
    client = new MongoClient(dburi!, options);
    client.on('connectionReady',()=>console.log("connection ready"))
    client.on('error',(e)=>console.log('Error while connecting',e))
    //@ts-expect-error ignoring types
    global._mongoClientPromise = client.connect();
  }
  //@ts-expect-error ignoring types
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(dburi!, options);
   client.on('connectionReady',()=>console.log("connection ready"))
   client.on('error',(e)=>console.log('Error while connecting',e))
  clientPromise = client.connect();
}


export default clientPromise as Promise<MongoClient>;
