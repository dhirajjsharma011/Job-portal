const express = require('express')
require("dotenv").config();
const app = express()
const dbconnection = require('./config/db')
const cors = require('cors')

app.use(cors())

// console.log(process.env.EMAIL);
// console.log(process.env.EMAIL_PASS);

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

dbconnection()
app.use('/api', require('./routes/AuthRoute'))

const PORT = process.env.PORT || 1111;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});