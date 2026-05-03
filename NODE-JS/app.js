const http = require('http');
const routes = require('./routes')

const server = http.createServer(routes.handler);

server.listen(3000);









// const server = http.createServer((req, res) => {
//     console.log(req.url, req.method, req.headers);
//     // process.exit();
//     res.setHeader('Content-Type', 'text/html');
//     res.write('<html>');
//     res.write('<body><h1>hello from Server?</h1>,</body>');
//     res.write('</html>');

//     res.end();

// });
