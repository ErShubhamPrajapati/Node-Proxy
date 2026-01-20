import httpProxy from "http-proxy";

import http from "http";

const proxy = httpProxy.createProxyServer({});

http.createServer((req, res) => {
  proxy.web(req, res, { target: "https://localhost:44317", secure: false });
}).listen(5000, () => {
    console.log("Proxy running on http://localhost:5000");
});