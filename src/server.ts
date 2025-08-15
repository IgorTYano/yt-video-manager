import * as http from "http";
import app from "./app";

const server = http.createServer(app);
const port = 8002;

server.listen(port, () => {
  console.log(`Server started on port ${port}.`);
});
