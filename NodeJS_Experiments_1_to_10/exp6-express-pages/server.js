const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const pagesDir = path.join(__dirname, 'pages');

function sendPage(fileName, res) {
  fs.readFile(path.join(pagesDir, fileName), 'utf8', (err, html) => {
    if (err) return res.status(500).send('Unable to load page');
    res.type('html').send(html);
  });
}

app.get('/', (req, res) => sendPage('home.html', res));
app.get('/about', (req, res) => sendPage('about.html', res));
app.get('/contact', (req, res) => sendPage('contact.html', res));

app.listen(6000, () => console.log('Express pages running at http://localhost:6000'));
