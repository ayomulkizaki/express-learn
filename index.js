const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
//import router
const router = require('./routes')

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
//define routes
app.use('/api', router);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Route to serve uploaded files (if needed)
app.get('/uploads/:filename', (req, res) => {
  res.sendFile(path.join(__dirname, 'uploads', req.params.filename));
});

// start server
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});