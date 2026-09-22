const http = require("http")

const server = http.createServer((req, res) => {
    const order = {
        orderId: 123,
        destination: "delhi",
        source: "ghaziabad",
        username: "John Doe"
    }
    console.log("Received request:", order)
    res.statusCode = 200
    
    res.setHeader("Content-Type", "text/html")
    res.setHeader("Custom-Header", "Custom Header Value")
    res.end("Welcome from the server")
})

server.listen(3000, "127.0.0.1", () => {
    console.log("Server is running on port 3000")
})