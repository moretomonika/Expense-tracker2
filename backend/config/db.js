// C:\Users\DELL\Desktop\Expense Tracker\backend\config\db.js
const mongoose =require('mongoose');
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{});
        console.log('MongoDB connected');
    }catch(err){
        console.error('Error connecting to MongoDB',err);
        process.exit(1);
    }
};
module.exports=connectDB;

































// C:\Users\DELL\Desktop\Expense Tracker\backend\config\db.js

/*const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {});
        
        // FIX: Use the 'connected' event for a guaranteed success log
        mongoose.connection.on('connected', () => {
            console.log('🎉 MongoDB connected successfully!');
        });

    } catch (err) {
        console.error('❌ Error connecting to MongoDB', err);
        process.exit(1);
    }
};

module.exports = connectDB;*/



































/*const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {});
        
        // Use the connection object's 'open' event for a reliable success log
        mongoose.connection.once('open', () => {
            console.log('💚 MongoDB connected successfully!');
        });

    } catch (err) {
        console.error('❌ Error connecting to MongoDB', err);
        process.exit(1);
    }
};

module.exports = connectDB;*/




















