import express from "express";
import dotenv from "dotenv";
import { MongoClient, ServerApiVersion } from "mongodb";
dotenv.config();

const app = express();
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.asca0m7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    const db = client.db("parcelDB")
    const parcelCollection = db.collection("parcels")
    // GET all parcels
app.get("/parcels", async (req, res) => {
  const parcels = await parcelCollection.find().toArray(); // fetch all documents
    res.json(parcels); // send as JSON
});
// POST a new parcel
app.post("/parcels", async (req, res) => {
  
    const newParcel = req.body; // the parcel data sent from client
    const result = await parcelCollection.insertOne(newParcel); // insert into collection
    res.json({ message: "Parcel added successfully", parcel: result });
 
});


    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

// Sample route
app.get("/", async (req, res) => {
  res.send("Hello from Express + MongoDB (native driver)!");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
