import { IncomingMessage, ServerResponse } from "http";
import serviceListEpisodes from "../services/list-service";
import serviceFilterEpisodes from "../services/filter-service";
import ContentType from "../utils/content-type";
import ResponseModel from "../models/response-model";

const getListEpisodes = async (request: IncomingMessage, response: ServerResponse) => {
  const content: ResponseModel = await serviceListEpisodes();

  response.writeHead(content.statusCode, { "content-type": ContentType.JSON });
  response.write(JSON.stringify(content.body));
  response.end();
};

const getFilteredEpisodes = async (request: IncomingMessage, response: ServerResponse) => {
  const content: ResponseModel = await serviceFilterEpisodes(request.url);

  response.writeHead(content.statusCode, { "content-type": ContentType.JSON });
  response.write(JSON.stringify(content.body));
  response.end();
};

export { getListEpisodes, getFilteredEpisodes };
