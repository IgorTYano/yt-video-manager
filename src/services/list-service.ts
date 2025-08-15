import ResponseModel from "../models/response-model";
import repo from "../repositories/repository";
import HttpStatusCode from "../utils/http-status-code";

const serviceListEpisodes = async (): Promise<ResponseModel> => {
  let responseFormat: ResponseModel = {
    statusCode: 0,
    body: [],
  };

  const data = await repo();

  responseFormat = {
    statusCode: data.length !== 0 ? HttpStatusCode.OK : HttpStatusCode.NO_CONTENT,
    body: data,
  };

  return responseFormat;
};

export default serviceListEpisodes;
