

// Initialize popovers globally using event delegation
const globalPopover = new bootstrap.Popover(document.body, {
    selector: '[data-bs-toggle="popover"]',
    // Add other options here if needed, like template or placement
});

// Fetch and display occupancy and cleaning states

// Add your custom JavaScript logic when clicked
document.getElementById('states-nav-button').addEventListener('click', async function () {

    for (const category of ['occupancy', 'cleaning']) {

        let states = {};
        if (category === 'occupancy') {
            states = await fetchOccupancyStates();
        } else if (category === 'cleaning') {
            states = await fetchCleaningStates();
        }


        const categoryTable = document.getElementById(`${category}-table`);
        const categoryTableBody = categoryTable.getElementsByTagName("tbody")[0];
        let tableHtml = '';
        states.forEach(state => {

            tableHtml += makeCategoryHtml(state, category);

        });
        categoryTableBody.innerHTML = tableHtml;
        document.getElementById(`${category}-table-count`).innerText = `Showing ${states.length} of ${states.length} states`
    }

});

function resetInput(element) {
    // Runs BEFORE the file dialog opens
    element.value = null;

}

function handleFileSelect(element, svgPreviewId) {

    //console.log("Handling file selection.");
    // Runs AFTER the user picks a file
    const file = element.files[0];
    if (file && (file.type === 'image/svg+xml' || file.name.endsWith('.svg'))) {
        const reader = new FileReader();

        reader.onload = function (e) {
            const svgRawContent = e.target.result;

            const svgRandomizedIds = randomizeSvgIds(svgRawContent);
            // Option A: Render it directly on your page as an inline SVG
            const svgPreviewElement = document.getElementById(svgPreviewId);
            svgPreviewElement.innerHTML = svgRandomizedIds;
            svgPreviewElement.setAttribute('data-bs-content', file.name);

            // Option B: Log the raw XML code (useful if you are sending the string to a database)
            // console.log("Raw SVG Code:", svgRawContent);
        };

        // Read the SVG file as text strings instead of a binary DataURL
        reader.readAsText(file);
    } else {
        alert('Please select a valid SVG file.');
    }
}

function clearSvgUploaderAndPreview(element, svgUploaderId, svgPreviewId) {

    document.getElementById(svgUploaderId).value = '';
    const svgPreviewElement = document.getElementById(svgPreviewId);
    svgPreviewElement.innerHTML = '';
    svgPreviewElement.setAttribute('data-bs-content', '');
    element.classList.add('d-none');
}
// Get occupancy states

// see common.js


function makeCategoryHtml(state, category) {

    let checkedString = "";
    if ((state.sticky)?.trim().toLowerCase() === "true"){
        checkedString = "checked";
    }

    let svgString = "";
    if (state.icon_svg!==null){
        svgString = state.icon_svg;
    }


    let categoryHtml = `
        <tr data-id="${state.id}">
            <td class="ps-2" data-label="Name: ">
                 <span class="editable" data-field="name">${state.name}
                </span>
            </td>
            <td data-label="Background Color: ">
                <div class="d-inline-flex align-items-center gap-2 editable-color">
                    <div class="position-relative legend-color-box">
                        <div class="position-absolute top-0 start-0 w-100 h-100 legend-background-box"></div>
                        <div class="position-absolute top-0 start-0 w-100 h-100" style="background-color: ${state.color}"></div>
                    </div>
                    <span>${state.color}</span>
                </div>
                <label for="${state.color}-color-picker" class="form-label"></label>
                <input type="color" id="${state.color}-color-picker" class="form-control form-control-color color-picker d-none " value="${state.color}">
                
            </td>
            <td data-label="Icon: ">
              
                <div class="upload-icon-input d-none mb-1">
                    <label for="#${category}-svg-uploader-${state.id}" class="form-label">Upload svg:</label>
                    <div class="input-group input-group-sm">
                        <input class="form-control" type="file" id="${category}-svg-uploader-${state.id}", accept=".svg, image/svg+xml" onclick="resetInput(this)" 
                            onchange="handleFileSelect(this, '${category}-svg-preview-${state.id}')">
                    </div>
                </div>
                <div class="d-flex">
                    <span class="editable-icon forty-by-forty-icon-parent" 
                        tabindex="0" 
                        role="button" 
                        class="p-3 border bg-light" 
                        data-bs-toggle="popover" 
                        data-bs-placement="top" 
                        data-bs-trigger="hover focus" 
                        data-bs-content="${state.icon_filename}"
                        id="${category}-svg-preview-${state.id}">${svgString}
                    </span>
                    <span class="remove-icon-button d-none ms-auto">
                        <button class="btn btn-outline-danger btn-sm" type="button" id="${category}-svg-clear-btn-${state.id}" 
                                    onclick="clearSvgUploaderAndPreview(this, '${category}-svg-uploader-${state.id}','${category}-svg-preview-${state.id}')">
                            Remove
                        </button>  
                    </span>
                </div>  
            </td>
            <td data-label="Sticky: ">
                <div class="form-check">
                    <input class="form-check-input border-dark sticky-check-label" type="checkbox" value="" id="${category}-${state.id}-sticky" disabled ${checkedString}>
                    <label class="form-check-label" for="${category}-${state.id}-sticky">
                    </label>
                </div>
            </td>
            
            <td class="ps-2" data-label="CBR ID:">
                 <span class="editable" data-field="cbr_id">${state.cbr_id}
                </span>
            </td>
            <td class="ps-2" data-label="Priority:">
                 <span class="editable" data-field="priority">${state.priority}
                </span>
            </td>  
            <td data-label="" class="text-end text-nowrap pe-2">
                <button class="btn btn-sm btn-outline-secondary edit-btn">Edit</button>
                <button class="btn btn-sm btn-success save-btn d-none">
                    <span id="${category}${state.id}SaveBtnSpinner" class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                        Save
                </button>
                <button class="btn btn-sm btn-secondary cancel-btn d-none">Cancel</button>
                <button class="btn btn-outline-danger btn-sm" onclick="deleteState('${state.id}', '${category}')">
                    <span id="${category}${state.id}DeleteBtnSpinner" class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                        Delete
                </button>               
            </td>  
        </tr>
        `;
    return categoryHtml;
}


for (const category of ['occupancy', 'cleaning']) {
    // Handle form submission
    const categoryForm = document.getElementById(`${category}-form`)

    categoryForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById(`${category}-name`).value;

        const color = document.getElementById(`${category}-color`).value;

        const previewSvgElement = document.getElementById(`${category}-svg-preview`);
        
        const icon_svg = previewSvgElement.innerHTML;

        const icon_filename = previewSvgElement.getAttribute('data-bs-content');

        const sticky = document.getElementById(`${category}-sticky`).checked;

        const cbr_id = document.getElementById(`${category}-cbr-id`).value;

        const priority = document.getElementById(`${category}-priority`).value;

        const spinner = document.getElementById(`${category}FormBtnSpinner`);

        try {
            spinner.classList.remove("d-none");

            const response = await fetch(`/api/${category}-states`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, color, icon_filename, icon_svg, cbr_id, priority, sticky })

            });

            if (response.ok) {
                categoryForm.reset();
                if (category === 'occupancy') {
                    states = await fetchOccupancyStates();
                } else if (category === 'cleaning') {
                    states = await fetchCleaningStates();
                } // Refresh list
                const dataObject = await response.json();
                const categoryTable = document.getElementById(`${category}-table`);
                const categoryTableBody = categoryTable.getElementsByTagName("tbody")[0];
                categoryTableBody.innerHTML += makeCategoryHtml(dataObject, category);

                const formElement = document.getElementById(`collapse-form-${category}`);
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(formElement);
                bsCollapse.hide();
            } else {
                const errData = await response.json();
                alert(`Error: ${errData.error}`);
            }
        } catch (error) {
            console.error('Error adding occupancy state:', error);
        } finally {
            spinner.classList.add("d-none");
        }
    });

}



// Delete occupancy state

async function deleteState(id, category) {
    const spinner = document.getElementById(`${category}${id}DeleteBtnSpinner`);

    const confirmed = await showConfirmModal("Are you sure you want to delete this record?");

    //if (confirm("Are you sure you want to delete this occupancy state?")) {
    if (confirmed) {
        // Action to take if user clicked OK
        try {
            spinner.classList.remove("d-none");

            const deleteResponse = await fetch(`/api/${category}-states/update/${id}`, { method: 'DELETE' });

            if (!deleteResponse.ok) {
                throw new Error('Delete failed')
            } else {
                console.log(`${category} state deleted.`);
                // fetchOccupancyStates();
                const data = await deleteResponse.json();
                const categoryTable = document.getElementById(`${category}-table`);
                const categoryTableBody = categoryTable.getElementsByTagName("tbody")[0];
                categoryTable.querySelector(`[data-id="${id}"]`).remove();
                document.getElementById(`${category}-table-count`).innerText = `Showing ${categoryTableBody.rows.length} of ${categoryTableBody.rows.length} states`;

            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            spinner.classList.add("d-none");
        }

    } else {
        // Action to take if user clicked Cancel
        console.log("Action canceled.");
    }

};

// Edit category state

for (const category of ['occupancy', 'cleaning']) {

    document.getElementById(`${category}-table`).addEventListener('click', function (e) {
        const target = e.target;
        const row = target.closest('tr');
        if (!row) return;

        const rowId = row.getAttribute('data-id');
        const editCells = row.querySelectorAll('.editable');
        const editColor = row.querySelector('.editable-color');
        const backgroundColorPicker = row.querySelector('.color-picker');

        const UploadIconInput = row.querySelector('.upload-icon-input');
        const removeIconButton = row.querySelector('.remove-icon-button');
        const editIcon = row.querySelector('.editable-icon');
        const sticky = row.querySelector('.sticky-check-label');

        const editBtn = row.querySelector('.edit-btn');
        const saveBtn = row.querySelector('.save-btn');
        const cancelBtn = row.querySelector('.cancel-btn');

        // --- 1. CLICK EDIT BUTTON ---
        if (target.classList.contains('edit-btn')) {
            editCells.forEach(cell => {
                // Save original text in a data attribute to support cancellation
                cell.dataset.originalValue = cell.innerText.trim();

                // Swap plain text out for a Bootstrap form control input
                const currentText = cell.innerText;
                cell.innerHTML = `<input type="text" class="form-control form-control-sm" value="${currentText}">`;

            });

            editColor.dataset.originalValue = editColor.innerText.trim();

            editColor.classList.add('d-none');
            backgroundColorPicker.classList.remove('d-none');


            UploadIconInput.classList.remove('d-none');
            removeIconButton.classList.remove('d-none');

            editIcon.dataset.originalValue = editIcon.innerHTML;

            sticky.disabled = false;

            sticky.dataset.originalValue = sticky.checked;  

            // editPriority.dataset.originalValue = editPriority.innerText.trim();
            // // Swap plain text out for a Bootstrap form control input
            // const currentText = editPriority.innerText;
            // editPriority.innerHTML = `<input type="number" min="1" max="10" class="form-control form-control-sm" value="${currentText}">`;


            // Toggle UI visibility using Bootstrap utility classes
            editBtn.classList.add('d-none');
            saveBtn.classList.remove('d-none');
            cancelBtn.classList.remove('d-none');
        }

        // --- 3. CLICK SAVE BUTTON (FETCH API) ---
        if (target.classList.contains('save-btn')) {
            const spinner = document.getElementById(`${category}${rowId}SaveBtnSpinner`);

            //const updatedData = { id: rowId };
            const updatedData = {};
            // Collect newly updated values from inputs
            editCells.forEach(cell => {
                const input = cell.querySelector('input');
                const fieldName = cell.getAttribute('data-field');
                updatedData[fieldName] = input.value.trim();
            });

            updatedData['color'] = backgroundColorPicker.value.trim();

            updatedData['icon_filename'] = editIcon.getAttribute('data-bs-content');

            updatedData['icon_svg'] = editIcon.innerHTML;

            updatedData['sticky'] = String(sticky.checked);

          


            saveBtn.disabled = true;
            //saveBtn.innerText = "Saving...";
            spinner.classList.remove("d-none");


            // Send payload via JSON to backend API using native JavaScript fetch
            fetch(`/api/${category}-states/update/${rowId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            })
                .then(response => {
                    if (!response.ok) throw new Error('Network update failed');
                    return response.json();
                })
                .then(data => {
                    // Update UI cell layout with the raw verified values
                    //fetchOccupancyStates();
                    // Toggle back button display state

                    row.innerHTML = makeCategoryHtml(data, category);
                    editBtn.classList.remove('d-none');
                    saveBtn.classList.add('d-none');
                    cancelBtn.classList.add('d-none');
                })
                .catch(error => {
                    alert('Failed to save data. Please check your connection.');
                    console.error('Fetch Error:', error);
                })
                .finally(() => {
                    // Reset save button layout properties
                    saveBtn.disabled = false;
                    //saveBtn.innerText = "Save";
                    spinner.classList.add("d-none");

                });

        }
        // --- 2. CLICK CANCEL BUTTON ---
        if (target.classList.contains('cancel-btn')) {
            editCells.forEach(cell => {
                // Revert back to original saved text value
                cell.innerText = cell.dataset.originalValue;
            });
            editColor.querySelector('div').style.backgroundColor = editColor.dataset.originalValue;
            editColor.querySelector('span').innerText = editColor.dataset.originalValue;


            editColor.classList.remove('d-none');
            backgroundColorPicker.classList.add('d-none');

            editIcon.innerHTML = editIcon.dataset.originalValue;

            UploadIconInput.classList.add('d-none');
            removeIconButton.classList.add('d-none');

            if ((sticky.dataset.originalValue)?.trim().toLowerCase() === "true"){
                sticky.checked = true;
            } else {
                sticky.checked = false;
            }

            sticky.disabled = true;

            // Reset visible action buttons
            editBtn.classList.remove('d-none');
            saveBtn.classList.add('d-none');
            cancelBtn.classList.add('d-none');
        }
    });
}


function randomizeSvgIds(svgString) {
    const uid = Math.random().toString(36).substring(2, 9);
    const idMap = new Map();

    // 1. Find and replace all id="..." definitions
    let updatedSvg = svgString.replace(/\bid=(["'])([^"']+)\1/g, (match, quote, id) => {
        const newId = `${id}-${uid}`;
        idMap.set(id, newId);
        return `id=${quote}${newId}${quote}`;
    });

    // 2. Replace all references to those IDs
    idMap.forEach((newId, oldId) => {
        const escapedId = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        // Replace url(#id) in attributes or inline <style> blocks
        const urlRegex = new RegExp(`url\\(\\s*(["']?)#${escapedId}\\1\\s*\\)`, 'g');
        updatedSvg = updatedSvg.replace(urlRegex, `url(#${newId})`);

        // Replace href="#id", xlink:href="#id", and aria-labelledby / aria-describedby
        const attrRegex = new RegExp(`\\b(href|xlink:href|aria-labelledby|aria-describedby)=(["'])#?${escapedId}\\2`, 'g');
        updatedSvg = updatedSvg.replace(attrRegex, (match, attr, quote) => {
            const prefix = attr.includes('href') ? '#' : '';
            return `${attr}=${quote}${prefix}${newId}${quote}`;
        });
    });

    return updatedSvg;
}
