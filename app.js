const express = require('express');

const app = express();
const port = 3001;

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Serve static files from "public" folder
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.render('index');
});
app.get('/quiz', (req, res) => {
    res.render('quiz');
  });
  app.get('/lessons', (req, res) => {
    res.render('lessons');
  });
  app.get("/webdevelopment", (req, res) => {
      res.render('web-development');
    });
  app.get('/data', (req, res) => {
    res.render('data');
  });
  app.get('/webdevelopment/lesson', (req, res) => {
    res.render('lessoncontent');
  });
  app.get('/data/lesson', (req, res) => {
    res.render('lessoncontent');
  });
app.get("/firebase.js", (req, res) => {
    res.sendFile(__dirname + "/firebase.js");
  });
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
