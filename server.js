const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config({path: './config.env'});
const app = require('./index');

const connectionString = process.env.DATABASE.replace('<db_password>' , process.env.PASSWORD);
mongoose.connect(
  connectionString
)
.then(() => console.log('DB connected'))
.catch(err => console.error(err));



// console.log(process.env.NODE_ENV);
const port = process.env.PORT||3000 ; 
app.listen(port , () => {
    console.log(`app started on port ${port}`);
})