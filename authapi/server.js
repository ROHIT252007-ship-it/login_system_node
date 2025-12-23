const express = require('express');
const app = express();
const dotenv = require('dotenv');

const db=require("./db");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

dotenv.config({quiet: true});

app.get('/', (req, res) =>
    res.send('welcome to auth api')
);
app.use('/auth', require('./router/auth.js'));
const PORT = process.env.PORT || 7584;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});