const http = require("node:http");
const server = http.createServer(function (request,response){
    switch (request.url){
        case "/" : 
          response.writeHead(200)
          return response.end("Welcome to Home Page!")

        case "/contact-us" :
           response.writeHead(200)
           return response.end("Welcome to Contact-us Page!")
    }
})

server.listen(8000,function(){
    console.log("http server is up on 8000 port.")
})