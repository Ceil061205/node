const http = require("http")

const server = http.createServer((req, res) => {
  if (req.url === './favicon.ico') {
    return res.end()
  }

  // 请求行
  console.log(req.method, req.url, req.httpVersion);
  // 获取ip地址
  console.log('接收到请求，客户端ip', req.socket.remoteAddress);

  // 请求头
  console.log(req.headers);
  console.log(req.headers['user-agent']);
  
  
  // 设置响应头
  // res.setHeader('')
  
  // 设置响应
  res.end('<h1>23hello</h1>')
})

const obj = { name: 'xyz' }
// 对象转成二维数组
console.log(Object.entries(obj));


server.listen(8080, () => {
  console.log('sever is run');
})
