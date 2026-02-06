const http = require("http")
// 创建http服务的方法的参数是个回调函数
// 回调函数在接受到请求的时候自动执行
// 接受到两个参数，请求对象和响应对象
// 返回一个服务对象
const server = http.createServer((req, res) => {
  console.log('接收到请求，客户端ip', req.socket.remoteAddress);
  
  // 设置响应
  res.end('<h1>hello</h1>')
})

// 启动服务 如果是80端口浏览器地址栏可以省略端口号 http://127.0.0.1 = localhost
// 第二个参数可以设置ip
server.listen(8080, () => {
  console.log('sever is run');
})

// 改代码之后 ctrl+c 停止后 重新运行 或者nodemon
// 查占用的杀进程 netstat -ano | findstr 8080