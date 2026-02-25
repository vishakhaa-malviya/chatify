// import app from './src/app.js';
// import express from 'express';
// import dotenv from 'dotenv';
// import Path from 'path';
// dotenv.config();

// const  __dirname =  Path.resolve();

// // make ready for deployment
// if(process.env.NODE_ENV === 'production') {
//     app.use(express.static(Path.join(__dirname, '../Frontend/app/dist')));

//     app.get('*', (req, res) => {
//         res.sendFile(Path.join(__dirname, '../Frontend/app/dist/index.html'));
//     });
// }
// app.listen(process.env.PORT, () => {
//     console.log('Server is running on port 3000');
// });

import app from './src/app.js';
import express from 'express';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const __dirname = path.resolve();

if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, '../Frontend/app/dist');

    app.use(express.static(distPath));

  app.get((req, res) => {  
    res.sendFile(path.join(distPath, 'index.html'));
    });
}

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
});
