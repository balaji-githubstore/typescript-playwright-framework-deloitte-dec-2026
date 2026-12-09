import xlsx from "xlsx";

const EXCEL_PATH = "test-data/openemr-data.xlsx";

export class ExcelUtils {

    public static getSheetDataIntoList(sheetName: string): any {
        //load workbook
        const workbook = xlsx.readFile(EXCEL_PATH);
        const sheet = workbook.Sheets[sheetName];

        if (!sheet) {
            throw new Error(`Sheet ${sheetName} is not found.`);
        }
        const data = xlsx.utils.sheet_to_json(sheet);
        return data;
    }
}