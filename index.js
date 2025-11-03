const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const app = express();
const port =process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://model-db:Lw9bG1MGDkuHfqWC@cluster0.26ledn2.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const db = client.db('model-db');
    const modelCollection = db.collection('models');


    // find
    //findone
    app.get('/models', async (req, res) => {
        const cursor = modelCollection.find();
        const result = await cursor.toArray();
        // const result = await modelCollection.find().toArray();
        // console.log(result)
        res.send(result);
    })

    app.get('/models/:id', async (req, res) => {
      const id = req.params.id;
      const query = {_id: new ObjectId(id)}
      const result = await modelCollection.findOne(query);
      res.send(result);
    })

    //delete one
    //delete many
    app.delete('/models/:id', async (req, res) =>{
      const id =  req.params.id;
      const query = {_id: new ObjectId(id)}
      const result = await modelCollection.deleteOne(query);
      res.send(result);
    })

    //post method
    // insertmany
    //insertone
    app.post('/models', async(req, res) => {
        const newCollection = req.body;
        const result = await modelCollection.insertOne(newCollection);
        res.send(result);
    })

    //update
    app.patch('/models/:id', async(req, res) => {
      const id = req.params.id;
      const updateModels = req.body;
      const query = {_id : new ObjectId(id)}
      const update = {
        $set: {
          name: updateModels.name,
          category: updateModels.category,
          description: updateModels.description,
          thumbnail: updateModels.thumbnail, 
        },
      };
      const result = await modelCollection.updateOne(query, update)
      res.send(result)
    })


    //latest data
    app.get('/latest-models', async(req, res) => {
      const result = await modelCollection
        .find()
        .sort({ created_at: 1 })
        .limit(6)
        .toArray();
      res.send(result);
    })




   
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);





app.get("/", (req, res) => {
  res.send("Hello World bro!");
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
