const path = require('path');
const express = require('express');
const cors = require('cors');
const { createTable} = require('./database');
const articleRoutes = require('./routes/articles');

const app = express();
const PORT = 3000;

app.use(corse());
app.use(express.json());

   app.use (express.static(path.join(__dirnamedirname,'..', 'client')));

   app .use('/articles', articleRoutes);

   app.use((req,res) => {
    res.status(404).json({ message: 'Adressen finns inte.'});

   });

   app.use((err,req, res, next) => {
    if(err.type === 'entity .parse.failed'){
        return res.status(400).json({message: 'Felaktig JSON iförfrågan. '});
    }
    });
    console.error(err);
    res.status(500).json({message:'Något gick fel på servern.' });
   
   createTable();
   app.listen(PORT, () =>{
    console.log(`Servern körs på http: //localhost:${PORT}`);

   });