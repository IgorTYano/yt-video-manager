import fs from "fs";
import path from "path";
import Video from "../models/video-model";

const dataPath = path.join(__dirname, "data.json");

const repo = async (name?: string): Promise<Video[]> => {
  const language = "utf-8";
  const rawData = fs.readFileSync(dataPath, language);
  let jsonFile = JSON.parse(rawData);

  if (name) {
    const searchTerm = name.trim().toLowerCase();
    jsonFile = jsonFile.filter(
      (item: Video) =>
        item.creator.toLowerCase().includes(searchTerm) ||
        searchTerm.includes(item.creator.toLowerCase())
    );
  }

  return jsonFile;
};

export default repo;
