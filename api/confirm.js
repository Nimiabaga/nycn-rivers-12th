import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);
const dbName = "nycn_rivers_12th";
const collectionName = "confirmations";

export default async function handler(req, res) {
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection(collectionName);

  if (req.method === "POST") {
    const { name, image } = req.body;
    if (!name || !image) {
      return res.status(400).json({ message: "Name and image are required." });
    }

    await collection.insertOne({ name, image });
    return res.status(200).json({ message: "Confirmation saved!" });
  }

  if (req.method === "GET") {
    const confirmations = await collection.find({}).toArray();
    return res.status(200).json(confirmations);
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
