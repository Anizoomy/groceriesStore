const express = require('express');
const PORT = 5050;
const app = express();

// app.use(express.json());

const router = require('./routes/groceriesRoutes');


app.use(express.json());
app.use(router);

app.listen(PORT,()=>{
  console.log(`Server is running on Port:${PORT}`);
  
});