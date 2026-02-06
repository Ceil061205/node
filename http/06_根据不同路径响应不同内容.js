const http = require("http")
const url = require('url')

const server = http.createServer((req, res) => {
  const pathname = url.parse(req.url).pathname

  switch (pathname) {
    case '/':
      res.setHeader('ccc', 'xxx')
      res.end('<h1>213hello</h1>')
      break
    case '/login':
      res.setHeader('ccc', 'xxx')
      res.end('<h1>213hello</h1>')
      break
    default:
      res.writeHead(404, 'not', {
        'd' : 'dd'
      })
      res.end('not found')
  }
})

server.listen(8080, () => {
  console.log('sever is run');
})
