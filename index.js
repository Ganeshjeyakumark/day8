const { MongoClient } = require("mongodb");

// Change this if you're using MongoDB Atlas
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function main() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("fullstackDB");
    const users = db.collection("users");

    // 3.1 CREATE
    await users.insertOne({
      name: "ganesh",
      email: "ganesh@gmail.com",
      role: "student"
    });
    console.log("Inserted sample user!");

    // 3.2 READ
    const allUsers = await users.find().toArray();
    console.log("All users:", allUsers);

    // 3.3 UPDATE
    await users.updateOne(
      { name: "ganesh" },
      { $set: { role: "graduate" } }
    );
    console.log("Updated ganesh's role!");

  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

main();
