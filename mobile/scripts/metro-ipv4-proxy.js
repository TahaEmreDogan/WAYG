const net = require("net");

const server = net.createServer((client) => {
  const upstream = net.connect({ host: "::1", port: 8081 });
  client.pipe(upstream);
  upstream.pipe(client);

  const close = () => {
    client.destroy();
    upstream.destroy();
  };

  client.on("error", close);
  upstream.on("error", close);
});

server.listen(8081, "127.0.0.1", () => {
  console.log("metro-ipv4-proxy listening on 127.0.0.1:8081 -> [::1]:8081");
});
