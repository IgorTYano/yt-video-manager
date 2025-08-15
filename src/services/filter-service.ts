import ResponseModel from "../models/response-model";
import repo from "../repositories/repository";
import HttpStatusCode from "../utils/http-status-code";

const serviceFilterEpisodes = async (name: string | undefined): Promise<ResponseModel> => {
  let responseFormat: ResponseModel = {
    statusCode: 0,
    body: [],
  };

  const queryString = name?.split("?p=")[1] || "";
  const data = await repo(queryString);

  responseFormat = {
    statusCode: data.length !== 0 ? HttpStatusCode.OK : HttpStatusCode.NO_CONTENT,
    body: data,
  };

  return responseFormat;
};

export default serviceFilterEpisodes;
