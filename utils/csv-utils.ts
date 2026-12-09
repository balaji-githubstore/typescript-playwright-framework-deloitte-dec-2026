import csv from "csvtojson";


export const validLoginData=await csv().fromFile("test-data/valid_login_data.csv")
// console.log(validLoginData)


class CsvUtils {
    public async getCsvData(filePath: string): Promise<any> {
        return await csv().fromFile(filePath);
    }
}

export default new CsvUtils();



