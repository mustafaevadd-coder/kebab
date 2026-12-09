const { MongoClient } = require('mongodb');
const { recipes } = require("./data");
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kebab';

async function main() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const database = client.db();
    const result = await database.command({ ping: 1 });
    console.log('MongoDB:', database.databaseName, 'ping:', result.ok);
    const recipeCollection = database.collection('recipes');
    await recipeCollection.createIndex({ slug: 1 }, { unique: true });
    const resultSeed = await recipeCollection.bulkWrite(recipes.map((recipe) => ({
      updateOne: { filter: { slug: recipe.slug }, update: { $setOnInsert: recipe }, upsert: true }
    })));
    console.log('Добавлено:', resultSeed.upsertedCount, '| Всего:', await recipeCollection.countDocuments());
  } finally {
    await client.close();
  }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
