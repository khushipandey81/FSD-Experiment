const fs = require('fs');
const fileName = 'sample.txt';

// CREATE
fs.writeFileSync(fileName, 'Hello! This file was created using Node.js.');

// READ
console.log('READ:', fs.readFileSync(fileName, 'utf8'));

// UPDATE (append content)
fs.appendFileSync(fileName, '\nThis line was added later.');
console.log('UPDATED:', fs.readFileSync(fileName, 'utf8'));

// DELETE
fs.unlinkSync(fileName);
console.log('File deleted successfully.');
