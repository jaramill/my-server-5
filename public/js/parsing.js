function csvToHtmlTable(csvObject) {
   
    const data = csvObject.csvString.replace(/"(.*?)"/g, (str) => str.replaceAll(',', '###COMMA###'));

    const rows = data.trim().split("\n");
    //const rows = cleanedString.trim().split("\n");
    let html = `<div class="table-responsive">\n`;
    html += `<table class="table table-bordered">\n`;

    rows.forEach((row, index) => {
        // replace repeating commas with one comma and replace single comma at the start and end of row (this removes empty cells on that row)
        //const cleanRow = row.replace(/,+/g, ',').trim().replace(/(^,)|(,$)/g, "");
        const columns = row.split(",");

        html += `<tr>\n`;

        columns.forEach(cell => {
            // Use <th> for the first header row, <td> for everything else
            //const tag = (index === 0) ? "th" : "td";
            //html += `    <${tag}>${cell.trim()}</${tag}>\n`;
            const data = cell.replaceAll('###COMMA###', ',');
            html += `<td>${data.trim()}</td>\n`;
        });

        html += `</tr>\n`;
    });
    html += `</table>\n`;
    html += `</div>\n`;
    // append first text extracted within the double quotes (the legend)
    //html += `<table border='1'><tr><td><pre>${savedText[0]}</pre></td></tr></table>`;
    return html;
}
function extractLegend(csvObject) {

    //const legendValues = [];
    const regex = /"([^"]*)"/g;

    // Extract matches using matchAll
    const matches = [...csvObject.csvString.matchAll(regex)];

    // Get the text inside the quotes (Capture Group 1)
    const results = matches.map(match => match[1]);
    //const match = csvString.match(/"([^"]*)"/);
    if (!results) {
        return "legend not found, legend must be enclosed by double quotes in csv";
    } else {
        const result = results.find(result => result.toLowerCase().includes("legend"));

        if (result) {
            const rows = result.trim().split("\n");
            let html = `<div class="table-responsive">\n`;
            html += `<table class="table table-bordered">\n`;
            html += `<thead><tr>\n`;
            html += `<th scope="col">cbr id</th>\n`;
            html += `<th scope="col">Description</th>\n`;
            // html += `<th scope="col" style="width: 1.5rem">Color</th>\n`; 
            html += `</tr></thead>\n`;

            rows.forEach((row, index) => {
                // replace repeating commas with one comma and replace single comma at the start and end of row (this removes empty cells on that row)
                //const cleanRow = row.replace(/,+/g, ',').trim().replace(/(^,)|(,$)/g, "");
                if (row && !row.toLowerCase().includes("legend")) {

                    const columns = row.split(":");
                    if (columns.length == 2) {
                        let value = "";
                        html += `<tr>\n`;
                        columns.forEach((cell, index) => {
                            // Use <th> for the first header row, <td> for everything else
                            //const tag = (index === 0) ? "th" : "td";
                            //html += `    <${tag}>${cell.trim()}</${tag}>\n`;

                            if (index == 0) {
                                value = cell.trim();
                                html += `<td class="${value}">${value}</td>\n`;
                                //legendValues.push(value);
                            } else {
                                html += `<td>${cell.trim()}</td>\n`;
                            }
                        });
                        // html += `<td><input type="color" class="form-control form-control-color legend-color-picker" data-id= ${value} value="#ffff"></td>\n`;
                        html += `</tr>\n`;
                    }
                }
            });
            html += `</table>\n`;
            html += `</div>\n`;
            return html;
        } else return `string(s) enclosed in double quotes do not include "legend"\n`;
        // append first text extracted within the double quotes (the legend)
        //html += `<table border='1'><tr><td><pre>${savedText[0]}</pre></td></tr></table>`;              
    }
}


function parseCsv(csvObject) {

    let result = null;
    let parsedObject = {csvDateGenerated: null, 'csvMonth': null, csvHeader: {}, csvRows: {} };

    //const rows = csvObject.csvString.trim().split("\n");

    const data = csvObject.csvString.replace(/"(.*?)"/g, (str) => str.replaceAll(',', '###COMMA###'));

    const rows = data.trim().split("\n");
    //const rows = cleanedString.trim().split("\n");
    //let message = "";
    //let otherRows = [];
    let dataRows = [];
    let headerRows = [];
    //let dateRows = [];
    rows.forEach((row, index) => {
        if (row.toLowerCase().startsWith("room")) {
            dataRows.push(row)
        } else if (row.includes("1,2,3")) {
            headerRows.push(row)
            // } else if (cleanRow.includes("Date")) {
            //   dateRows.push(cleanRow)
        } else if (index==1) {
            // Split row by comma (note: simple split works if values aren't quoted with commas)
            const cells = row.split(',');
            let dateCell = cells.find(cell => cell.trim() !== '');
            // Check if the string begins and ends with a double quote
            if (dateCell.startsWith('"') && dateCell.endsWith('"')) {
                dateCell = dateCell.slice(1, -1);
            }
            parsedObject.csvDateGenerated = dateCell.replaceAll('###COMMA###', ',');
            //console.log(parsedObject.csvDateGenerated);

        }
    });
    const headers = headerRows[0].split(',').map(header => header.trim());

    // Get eg Jun and 26 from Jun-26

    const monthYear = headers[0].replace(/[\s/_]+/g, '-');
    const parts = monthYear.split('-').map(part => part.trim());
    const firstPart = convertMonthToNumber(parts[0]);
    const secondPart = convertMonthToNumber(parts[1]);
    let month = "";
    let year = "";
    if (firstPart !== null && secondPart === null) {
        month = String(firstPart).padStart(2,'0');
        year = String(convertYearTo4digits(parts[1]));
    } else if (firstPart === null && secondPart !== null) {
        month = String(secondPart).padStart(2,'0');;
        year = String(convertYearTo4digits(parts[1]));
    } else if (firstPart !== null && !secondPart !== null) {
        result = `ambiguous date format in first cell of date row: ${monthYearString}`;
        return [result, null];
    } else {
        result = `unrecognized date format in first cell of date row: ${monthYearString}`;
        return [result, null];
    }

    parsedObject.csvMonth = `${month}-${year}`;

    const headersSliced = headers.slice(1);

    headersSliced.forEach((header, index) => {
        if (header) {
            const dateStr = `${year}-${month}-${String(header).padStart(2,'0')}`;
            const value = dateToDateString(new Date(`${dateStr}T00:00:00`));
            parsedObject.csvHeader[index] = value;
        }
    });


    //dataRows.slice(1).forEach((row,row_index) => {
    dataRows.forEach((row) => {
        const cells = row.split(',').map(value => value.trim());
        const roomId = cells[0].replaceAll(" ", "_").trim();;

        cells.forEach((cell, index) => {

            if (index == 0) {
                parsedObject.csvRows[roomId] = {};

            } else if (cell) {
                parsedObject.csvRows[roomId][index - 1] = cell.trim();
            }
        });

    });

    result = "success";
    return [result, parsedObject];
}

function convertMonthToNumber(monthName) {
    // Append a temporary day and year so JavaScript can parse it
    const date = new Date(`${monthName} 1, 2000`);
    const monthIndex = date.getMonth();

    // getMonth() returns 7 for August, so add 1 to get 8
    // Return null if the input string is invalid (NaN)
    return isNaN(monthIndex) ? null : monthIndex + 1;
}
function convertYearTo4digits(year) {
    const yearInt = parseInt(year);
    return yearInt < 100 ? yearInt + 2000 : yearInt
}

async function checkIfMonthExists(csvMonth) {
    //console.log(occupancyData)
    try {

        const response = await fetch(`/api/csvs/check/${csvMonth}`);

        if (!response.ok) {
            throw new Error('Check failed')
        }
        const data = await response.json();

        // will be null if csv for this month not in database
        return data;

    } catch (error) {
        console.error('Network Error:', error);
    }
}
function parsedObjectToHtmlTable(parsedObject) {

    let html = ``;
    html = `<div class="table-responsive table-freeze-container">\n`;
    html += `<table class="table table-sm table-bordered">\n`;
    html += `<thead><tr>`;
    html += `<th class="freeze-col freeze-row-th"></th>\n`;

    Object.values(parsedObject.csvHeader).forEach(value => {
        html += `<th>${value}</th>\n`;
    });

    html += `</tr></thead>\n`;
    for (const [key, row] of Object.entries(parsedObject.csvRows)) {
            // console.log(`${key}: ${value}`);
            html += `<tr><td class="text-nowrap freeze-col">${key}</td>\n`;
            Object.values(row).forEach(value => {

                html += `<td>${value}</td>\n`;

            });
            html += `</tr>\n`;
        };

    html += `</table>\n`;
    html += `</div>\n`;
    return html;
};

async function parsedObjectToHtmlTablewithOccupancyStates(parsedObject) {

    let html = ``;
    html = `<div class="table-responsive table-freeze-container">\n`;
    html += `<table class="table table-sm table-bordered">\n`;
    html += `<thead><tr>`;
    html += `<th class="freeze-col freeze-row-th"></th>\n`;

    Object.values(parsedObject.csvHeader).forEach(value => {
        html += `<th>${value}</th>\n`;
    });

    
    

    html += `</tr></thead>\n`;
    for (const [key, row] of Object.entries(parsedObject.csvRows)) {
            // console.log(`${key}: ${value}`);
            html += `<tr><td class="text-nowrap freeze-col">${key}</td>\n`;
            Object.values(row).forEach(value => {

                html += `<td>${MyApp.occupancyStateByCbrId[value]}</td>\n`;

            });
            html += `</tr>\n`;
        };

    html += `</table>\n`;
    html += `</div>\n`;
    return html;
};

async function parsedObjectToOccupancyByDate(parsedObject) {

    const timestamp = Date.now();

    const occupancyByDate = {}

    for (const [key, value] of Object.entries(parsedObject.csvHeader)) {
        occupancyByDate[value] = {};
        for (const [roomId, row] of Object.entries(parsedObject.csvRows)) {
            occupancyByDate[value][roomId] = {'stateName': MyApp.occupancyStateByCbrId[row[key]], 'loggedUser': MyApp.loggedUserInitials, 'timestamp': timestamp};
            
        };
    };

    return occupancyByDate;
};
