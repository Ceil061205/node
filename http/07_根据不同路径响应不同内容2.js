const http = require("http")
const url = require('url')

const server = http.createServer((req, res) => {
  const pathname = url.parse(req.url).pathname

  if (pathname === '/' || pathname === '/index') {
    res.end('hhhhhh')
  } else if (pathname === './login' && req.method === 'GET') {
    res.end('lllllllgetl')
  }
})

server.listen(8080, () => {
  console.log('sever is run');
})


// get和post区别
// get向服务器获取数据 请求报文没有请求体 不安全通过查询字符串向服务器传递数据 受限于url长度
// post提交数据 请求报文有请求体 默认不可见较安全 理论上没有数据的限制
