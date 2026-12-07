// Fetch and display uploads

window.MyApp = {

    occupancyStateByCbrId: {},

    users: {},
    loggedUserInitials: null,
    loggedUserAvatarColor: null,

};


// 1. Runs as soon as the HTML is ready (Recommended for most tasks)
document.addEventListener("DOMContentLoaded", async () => {
    //console.log("DOM fully parsed and ready!");
    makeUploadsTable();
    const occupancyStates = await fetchOccupancyStates();

    occupancyStates.forEach(state => {

        MyApp.occupancyStateByCbrId[state.cbr_id] = state.name;

    });


    MyApp.users = await fetchUsers();

    document.getElementById('login-dropdown').innerHTML = createLoginDropdownHtml();

    updateLoggedUser();

});

async function makeUploadsTable() {
    const uploads = await fetchUploads();
    const uploadsTable = document.getElementById('uploads-table');
    const uploadsTableBody = uploadsTable.getElementsByTagName("tbody")[0];
    let tableHTML = '';
    uploads.forEach(upload => {
        tableHTML = makeUploadHtml(upload) + tableHTML;
    });
    uploadsTableBody.innerHTML = tableHTML;

    document.getElementById("upload-table-count").innerText = `Showing ${uploadsTableBody.rows.length} of ${uploadsTableBody.rows.length} uploads`;


}


// Add your custom JavaScript logic when clicked
document.getElementById('uploads-nav-button').addEventListener('click', async function () {

    makeUploadsTable();
});


async function fetchUploads() {
    try {
        const response = await fetch(`/api/csvs`);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const uploads = await response.json();

        return uploads;
    } catch (error) {
        console.error('Error fetching uploads:', error);
    };
}

function makeUploadHtml(upload) {
    const uploadHtml = `
        <tr data-id="${upload.id}">
            <td class="ps-2" data-label="File name: ">
                <span data-field="csv_name">${upload.csv_name}
                </span>
            </td>
            <td data-label="Month: ">
                <span data-field="csv_month">${upload.csv_month}
                </span>
            </td>
            <td data-label="Date generated: ">
                <span data-field="csv_date_generated">${upload.csv_date_generated}
                </span>
            </td>
            <td data-label="Date uploaded: ">
                <span data-field="date_modified">${upload.date_modified}
                </span>
            </td>
            <td data-label="Actions: " class="text-end text-nowrap pe-2">
                <button class="btn btn-outline-info btn-sm" onclick="viewUpload(${upload.id})">View</button>
                <button class="btn btn-outline-danger btn-sm" onclick="deleteCsvAndOccupancy(${upload.id})">Delete
                    <span id="upload${upload.id}DeleteBtnSpinner" class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                </button>
            </td>
        </tr>
        `;
    return uploadHtml;
};
async function viewUpload(id) {

    try {
        const response = await fetch(`/api/csvs/${id}`);

        if (!response.ok) {
            throw new Error('Fetch failed')
        };
        const data = await response.json();

        if (data) {
            for (const element of uploadButtons) {
                element.classList.add('d-none');
            };
            hiddenDiv.classList.remove('d-none'); // Show the div

            let csvObject = { 'csvName': null, 'csvString': null };

            csvObject.csvString = data.csv_data;
            document.getElementById("csv-contents").innerHTML = csvToHtmlTable(csvObject);

            //let roomOccupancyByDate = {};

            let result = null;
            let parsedObject = {};
            [result, parsedObject] = parseCsv(csvObject);

            document.getElementById("parsed-csv-contents").innerHTML = parsedObjectToHtmlTable(parsedObject);
            //const occupancyStateByCbrId = await getOccupancyStateByCbrId();
            document.getElementById("occupancy-data-contents").innerHTML = await parsedObjectToHtmlTablewithOccupancyStates(parsedObject);
            document.getElementById("csv-legend-contents").innerHTML = extractLegend(csvObject);


        };
    } catch (error) {
        console.error('Error:', error);
    };
};

async function deleteCsvAndOccupancy(id) {

    const spinner = document.getElementById(`upload${id}DeleteBtnSpinner`);

    const confirmed = await showConfirmModal("Are you sure you want to delete this record?");

    //if (confirm("Are you sure you want to delete this csv and its data from the occupancy table?")) {
    // Action to take if user clicked OK
    if (confirmed) {
        try {
            spinner.classList.remove("d-none");
            const response = await fetch(`/api/csvs/month/${id}`);
            if (!response.ok) {
                throw new Error('Delete failed')
            };
            const data = await response.json();

            const deleteData = await deleteOccupancy(data.csv_month);

            const deleteResponse = await fetch(`/api/csvs/update/${id}`, { method: 'DELETE' });

            if (!deleteResponse.ok) {
                throw new Error('Delete failed')
            } else {
                const data = await deleteResponse.json();
                const uploadsTable = document.getElementById('uploads-table');
                const uploadsTableBody = uploadsTable.getElementsByTagName("tbody")[0];
                uploadsTable.querySelector(`[data-id="${id}"]`).remove();
                document.getElementById("upload-table-count").innerText = `Showing ${uploadsTableBody.rows.length} of ${uploadsTableBody.rows.length} uploads`

            };
        } catch (error) {
            console.error('Error:', error);
        } finally {
            spinner.classList.add("d-none");

        };

    } else {
        // Action to take if user clicked Cancel
        console.log("Action canceled.");
    };
}

//document.getElementById("file-input").addEventListener("change", handleFileSelection);

document.getElementById("file-input-multiple").addEventListener("change", handleMultipleFileSelection);

const hiddenDiv = document.getElementById('hidden-div');

const hiddenDivMultipleUpload = document.getElementById('hidden-div-multiple-upload');

const multipleMessage = document.getElementById('multiple-file-message');

const uploadButtons = document.getElementsByClassName("upload-csv-button");


async function handleMultipleFileSelection(event) {


    const files = Array.from(event.target.files); // Convert FileList to a standard Array

    const spinnerMultiple = document.getElementById('uploadBtnSpinnerMultiple');

    // Validate file existence and type
    if (files.length == 0) {


        const alertElement = document.getElementById("alert-element-multiple");
        alertElement.classList.remove('d-none');
        document.getElementById("alert-text-multiple").innerText = `Please select at least one file`;

        return;
    }

    let uploaded_files = 0;
    for (const file of files) {

        let roomOccupancyByDate = {};

        let csvObject = { 'csvName': null, csvString: null };

        csvObject.csvName = file.name;

        if (!file.type.startsWith("text")) {
            const alertElement = document.getElementById("alert-element-multiple");
            alertElement.classList.remove('d-none');
            document.getElementById("alert-text-multiple").innerText += `${csvObject.csvName}: Unsupported file type, skipping file.\n`;

            continue;
        }
        const extension = file.name.split('.').pop().toLowerCase();

        //const allowedExtensions = [''];

        if (extension !== 'csv') {
            const alertElement = document.getElementById("alert-element-multiple");
            alertElement.classList.remove('d-none');
            document.getElementById("alert-text-multiple").innerText += `${csvObject.csvName}: File extension must be csv, skipping file.\n`;

            continue;
        } else {
            const reader = new FileReader();

            reader.onload = async () => {
                csvObject.csvString = reader.result;

                if (csvObject.csvString) {
                    //hiddenDiv.classList.remove('d-none'); // Show the div
                    spinnerMultiple.classList.remove('d-none');
                    hiddenDivMultipleUpload.classList.remove('d-none'); // Show the div
                    //document.getElementById("csv-contents").innerHTML = csvToHtmlTable(csvObject);
                    let result = null;
                    let parsedObject = {};
                    [result, parsedObject] = parseCsv(csvObject);
                    if (result !== "success") {
                        const alertElement = document.getElementById("alert-element-multiple");
                        alertElement.classList.remove('d-none');
                        document.getElementById("alert-text-multiple").innerText += `${csvObject.csvName}: ${result}, skipping file.`;

                    } else {
                        //document.getElementById("parsed-csv-contents").innerHTML = parsedObjectToHtmlTable(parsedObject);
                        //const occupancyStateByCbrId = await getOccupancyStateByCbrId();
                        //document.getElementById("occupancy-data-contents").innerHTML = parsedObjectToHtmlTable(parsedObject, occupancyStateByCbrId);
                        roomOccupancyByDate = await parsedObjectToOccupancyByDate(parsedObject);

                        //document.getElementById("csv-legend-contents").innerHTML = extractLegend(csvObject);

                        await uploadCsvAndOccupancyForMultiple(null, csvObject, parsedObject, roomOccupancyByDate);

                        uploaded_files += 1;
                        multipleMessage.innerText = `Uploaded ${uploaded_files} out of ${files.length} files`;

                        // for (const element of uploadButtons) {
                        //     element.addEventListener("click", (event) => uploadCsvAndOccupancyCheckMonthFirst(event, csvObject, parsedObject, roomOccupancyByDate), { once: true });
                        // }
                    }
                    spinnerMultiple.classList.add('d-none');

                } else {
                    //hiddenDivMultiple.classList.add('d-none');    // Hide it again
                };


            };
            reader.onerror = () => {
                alert("Error reading the file. Please try again.", "error");
            };
            reader.readAsText(file);
        }

    }

    spinnerMultiple.classList.add("d-none");


    // Read the file

}
const previewButtons = document.getElementsByClassName("preview-button");

for (const element of previewButtons) {
    element.addEventListener("click", hidePreview);
}

function hidePreview() {
    hiddenDiv.classList.add('d-none');
    for (const element of uploadButtons) {
        element.classList.remove('d-none');
    }
}



async function uploadCsvAndOccupancyForMultiple(event, csvObject, parsedObject, roomOccupancyByDate) {

    const uploadsTable = document.getElementById('uploads-table')
    const uploadsTableBody = uploadsTable.getElementsByTagName("tbody")[0];


    const data = await checkIfMonthExists(parsedObject.csvMonth);

    if (data.exists) {

        const alertElement = document.getElementById("alert-element-multiple");
        alertElement.classList.remove('d-none');
        document.getElementById("alert-text-multiple").innerText += `Replaced existing occupancy data for the month of ${parsedObject.csvMonth}\n`;
        const csvData = await uploadCsvandOccupancy(csvObject.csvName, parsedObject.csvMonth, parsedObject.csvDateGenerated, csvObject.csvString, roomOccupancyByDate);
        uploadsTable.querySelector(`[data-id="${data.data.id}"]`).remove();

    }
    const csvData = await uploadCsvandOccupancy(csvObject.csvName, parsedObject.csvMonth, parsedObject.csvDateGenerated, csvObject.csvString, roomOccupancyByDate);
    uploadsTableBody.innerHTML = makeUploadHtml(csvData) + uploadsTableBody.innerHTML;
    document.getElementById("upload-table-count").innerText = `Showing ${uploadsTableBody.rows.length} of ${uploadsTableBody.rows.length} uploads`

    //hiddenDivMultiple.classList.add('d-none');

}

async function uploadCsvandOccupancy(csvName, csvMonth, csvDateGenerated, csvString, roomOccupancyByDate) {
    try {
        const csvResponse = await fetch(`/api/csvs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // 'Content-Type': 'text/plain'
            },

            body: JSON.stringify({ csvName, csvMonth, csvDateGenerated, csvString })
        });

        const csvData = await csvResponse.json();

        const occupancyResponse = await fetch(`/api/occupancy/batch`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // 'Content-Type': 'text/plain'
            },

            body: JSON.stringify({ roomOccupancyByDate })
        });
        //console.log(roomOccupancyByDate);
        const occupancyData = await occupancyResponse.json();

        return csvData;


    } catch (error) {
        console.error('Network Error:', error);
    }
}


async function deleteOccupancy(csvMonth) {
    try {

        const deleteResponse = await fetch(`/api/occupancy/batch/${csvMonth}`, { method: 'DELETE' });
        if (deleteResponse.ok) {


        } else {
            const errData = await response.json();
            alert(`Error: ${errData.error}`);
        }
        // const message = await response.text();
    } catch (error) {
        console.error('Network Error:', error);
    }
}
