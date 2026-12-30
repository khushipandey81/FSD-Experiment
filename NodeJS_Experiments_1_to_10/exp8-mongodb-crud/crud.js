const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    const collection = client.db('studentDB').collection('students');

    // Insert five sample student records.
    await collection.deleteMany({});
    await collection.insertMany([
      { name: 'Asha', age: 21, course: 'BCA' },
      { name: 'Ravi', age: 22, course: 'BCA' },
      { name: 'Neha', age: 19, course: 'BBA' },
      { name: 'Aman', age: 23, course: 'BCA' },
      { name: 'Priya', age: 20, course: 'BBA' }
    ]);
    console.log('Inserted 5 students.');

    console.log('Students older than 20:');
    console.log(await collection.find({ age: { $gt: 20 } }).toArray());

    const updateResult = await collection.updateOne(
      { name: 'Asha' },
      { $set: { age: 22 } }
    );
    console.log('Updated documents:', updateResult.modifiedCount);

    const deleteResult = await collection.deleteOne({ name: 'Neha' });
    console.log('Deleted documents:', deleteResult.deletedCount);
  } catch (error) {
    console.error('MongoDB error:', error.message);
  } finally {
    await client.close();
  }
}

main();
