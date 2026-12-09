const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kebab';
const Example = mongoose.model('Example', { name: String }, 'orm_examples');

async function run() {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  const entry = await Example.findOneAndUpdate({ name: 'Зира' }, { name: 'Зира' },
    { upsert: true, new: true });
  console.log('Mongoose:', entry.name);
}
run().catch((error) => { console.error(error.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
