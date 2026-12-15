const connectDB = require('../config/db');

// Vercel can pause an instance while it is still connecting, so the first
// attempt may have already expired by the time a request arrives. Retry once.
const requireDB = async (req, res, next) => {
    try{
        await connectDB().catch(() => connectDB());
    }catch(error){
        console.error('MongoDB connection failed:', error.message);
        return res.status(503).json({
            message:"Server problem, please try again."
        });
    }
    next();
}

module.exports = {
    requireDB,
}
