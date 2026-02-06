const http = require("http")
// const url = require('url')
const {URL} = require("url")

const server = http.createServer((req, res) => {
  // 解析url
  // const urlI = url.parse(req.url, true)
  // console.log(urlI.query);

  // 第二种方式
  const urlInfo = new URL('http://127.0.0.1' + req.url);
  console.log(urlInfo);
  console.log(urlInfo.searchParams);
  console.log(urlInfo.searchParams.get('a'));
  
  
  // 设置响应
  res.end('<h1>213hello</h1>')
})




server.listen(8080, () => {
  console.log('sever is run');
})
