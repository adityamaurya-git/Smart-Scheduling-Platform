const mongoose = require('mongoose');

let connection = null;

// Reuses one connection per server instance. A failed attempt is forgotten,
// so the next call tries again instead of leaving the instance stuck.
function connectDB(){
    if(!connection){
        connection = mongoose.connect(process.env.MONGODB_URL, {
            serverSelectionTimeoutMS: 5000,
        }).catch((err)=>{
            connection = null;
            throw err;
        });
    }
    return connection;
}

module.exports = connectDB;
