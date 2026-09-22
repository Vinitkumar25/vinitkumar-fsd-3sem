import http from "http";

const server = http.createServer((req, res) => {
    console.log("hello world");
    console.log("req.url:", req.url);
    //if(req.url=="/"){
    res.end("welcome to home route");
} else if (req.url == "/about") {
    res.end("about page 3");
});

server.listen(3000, () => {
    console.log("Server running at http://127.0.0.1:/3000/");
});