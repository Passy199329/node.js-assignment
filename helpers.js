module.exports = {
  sendJSON(res, status, success, data, error) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success, data, error }));
  },

  parseBody(req) {
    return new Promise(resolve => {
      let body = "";
      req.on("data", chunk => body += chunk);
      req.on("end", () => resolve(JSON.parse(body || "{}")));
    });
  }
};
