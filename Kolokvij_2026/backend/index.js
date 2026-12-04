const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/hello', (request, response) => {
    return response.send('Hello world');
});
app.get('/index', (request, response) => {
    return response.send("index.html");
});
app.get('/login', (request, response) => {
    return response.send("Test");
});
app.post('/login', (request, response) => {
    return response.send("1 2 3");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});