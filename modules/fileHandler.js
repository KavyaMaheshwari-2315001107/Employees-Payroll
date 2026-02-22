import fs from "fs";

const filePath = "./data.json";

export const readData = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};