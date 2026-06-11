const express = require('express');
const colors = require('colors');
const App = express();
const puerto = 6767;

App.get('/' , (req, resp) => {
    resp.send('Hola, ya nos vamos');
});

App.listen(puerto,() => {
console.log(`servidor iniciando en el puerto ${puerto}`);
});

/*http://localhost:6767/*/