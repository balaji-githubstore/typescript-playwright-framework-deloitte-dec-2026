import fs from "node:fs";

const JSON_PATH="test-data/data.json"

export class JsonUtils {
    public static getJsonValue(key?: string): any {
        const jsonObj = JSON.parse(fs.readFileSync(JSON_PATH, "utf-8"));
        if (typeof key === "undefined") {
            return jsonObj;
        }
        return jsonObj[key];
    }
}