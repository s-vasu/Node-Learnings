const path = require('path');
const express = require('express');

const adminROutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded({extended: false}));
// give access to public folder 
app.use(express.static(path.join(__dirname, 'public')));

app.use('/admin', adminROutes);
app.use(shopRoutes);


app.use('/', (req, res, next) => {
    res.status(404).sendFile(path.join(__dirname,'views', '404.html')); 
})


// const server = HTMLOutputElement.createServer(app);

app.listen(3000);