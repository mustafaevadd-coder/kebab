const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kebab';
const exampleSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }
});
const Example = mongoose.model('Example', exampleSchema, 'orm_examples');

async function run() {
  if (!new Example({ name: "" }).validateSync()) throw new Error("Пустое имя должно отклоняться");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  const entry = await Example.findOneAndUpdate({ name: 'Зира' }, { name: 'Зира' },
    { upsert: true, new: true });
  console.log('Mongoose:', entry.name);
  const Recipe = require("./models/recipe");
  const recipe = await Recipe.findOne({ slug: "lamb" });
  if (!recipe || recipe.validateSync()) throw new Error("Не найдена подходящая карточка");
  console.log("Recipe:", recipe.name);
}
run().catch((error) => { console.error(error.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
