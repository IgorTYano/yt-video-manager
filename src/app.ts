import * as http from "http";
import { getListEpisodes, getFilteredEpisodes } from "./controllers/controller";
import Routes from "./routes/routes";
import HttpMethods from "./utils/http-methods";

const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  const baseUrl = request.url?.split("?")[0];

  //Routes
  if (request.method === HttpMethods.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(request, response);
  }

  if (request.method === HttpMethods.GET && baseUrl === Routes.CREATOR) {
    await getFilteredEpisodes(request, response);
  }
};

export default app;
