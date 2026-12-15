const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const departmentRoutes = require('./routes/department.routes')
const facultyRoutes = require('./routes/faculty.routes')
const roomRoutes = require('./routes/room.routes')
const subjectRoutes = require('./routes/subject.routes');
const sectionRoutes = require('./routes/section.routes');
const timetableRoutes = require('./routes/timetable.routes')
const dashboardRoutes = require('./routes/dashboard.routes')
const { requireDB } = require('./middlewares/db.middleware')
// const path = require('path');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const allowedOrigins = [
    'http://localhost:5173',
    'https://smart-scheduling-platform-rwwk.vercel.app'
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.log('CORS blocked origin:', origin);
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204
}));

// app.use(express.static(path.join(__dirname, '../public')));

app.get('/' , (req, res) =>{
    res.send("server started");
})

app.use('/api', requireDB);

app.use('/api/auth', authRoutes);
app.use('/api/department', departmentRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/room', roomRoutes);
app.use('/api/subject', subjectRoutes);
app.use('/api/section', sectionRoutes);


// --- THIS IS THE CORRECTED LINE ---
// The base path is now specific, matching the frontend and avoiding conflicts.
app.use('/api/timetables' , timetableRoutes);
app.use('/api/dashboard', dashboardRoutes);


// app.get('*name' , (req ,res)=>{
//     res.sendFile(path.join(__dirname,  '../public/index.html'));
// })

module.exports = app;
