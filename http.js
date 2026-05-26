    const http= require('http');
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.write('welcome to our home page Rishi');
    }
    if (req.url==='/about'){
        res.write('welcome to our about page Rishi');
    }
    res.end(`oops! we can't seem to find the page you are looking for`);
});
//    res.write('welcome to our home page Rishi');
//    res.end();
//});
server.listen(5000);
