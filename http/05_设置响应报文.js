const http = require("http")
// const url = require('url')
const {URL} = require("url")

const server = http.createServer((req, res) => {
  // 设置响应状态码
  // res.statusCode = 222;
  // // 响应状态描述
  // res.statusMessage = 'right'
  // // 设置响应头
  // res.setHeader('Conent-type', 'text/html;charset=utf-8')
  // // 向响应体写入内容
  // res.write('11111112343')
  // 同时设置响应 状态码 信息 头
  res.writeHead(221, 'rrr', {
    'Server': 'ngix 2.1.1'
  })
  // 结束响应
  res.end('<h1>213hello</h1>')
})


server.listen(8080, () => {
  console.log('sever is run');
})
