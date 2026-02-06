const http = require("http")
// const url = require('url')
const {URL} = require("url")

const server = http.createServer((req, res) => {
  // 监听data事件
  req.on('data', chunk => {
    console.log(chunk);
  })

  req.on('end', () => {
    console.log('end');
  })
  
  // 设置响应
  res.end('<h1>213hello</h1>')
})


server.listen(8080, () => {
  console.log('sever is run');
})
