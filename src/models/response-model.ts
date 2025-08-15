import Video from "./video-model";

interface ResponseModel {
    statusCode: number,
    body: Video[]
}

export default ResponseModel;