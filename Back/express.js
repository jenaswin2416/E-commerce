const express = require('express');
const connect= require('./db');
const bodyParser = require('body-parser')
const cors = require('cors')
const app = express();
const router = require('./router');
app.use(bodyParser.json());
app.use(cors())
app.use(express.static(`${__dirname}/upload`));
app.use('/', router);
app.listen(3000, () => {
  console.log('Server listening on port 3000');
});