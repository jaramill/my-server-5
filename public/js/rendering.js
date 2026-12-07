
function renderRooms() {


    document.getElementById('map-view-contents').innerHTML = renderRoomsMapMode();

    //const listViewDiv = document.getElementById("list-view-contents")


    const listViewTable = document.getElementById('list-view-table');
    const listViewTableBody = listViewTable.getElementsByTagName("tbody")[0];

    listViewTableBody.innerHTML = renderRoomsListMode();

    const summaryTable = document.getElementById('summary-table');
    const summaryTableBody = summaryTable.getElementsByTagName("tbody")[0];

    summaryTableBody.innerHTML = renderSummaryTable();

    const headers = listViewTable.querySelectorAll('thead th');

    listViewTable.querySelector('thead').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;

        const th = button.closest('th');
        const colIndex = th.cellIndex;
        const isNumeric = th.dataset.type === 'number';
        const currentSort = th.getAttribute('aria-sort');
        const isAsc = currentSort !== 'ascending';

        // Reset aria-sort on all headers, then set on the active column
        headers.forEach(header => header.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', isAsc ? 'ascending' : 'descending');

        // Convert rows to an array and sort
        const rows = Array.from(listViewTableBody.querySelectorAll('tr'));

        rows.sort((rowA, rowB) => {
            const cellA = rowA.cells[colIndex].textContent.trim();
            const cellB = rowB.cells[colIndex].textContent.trim();

            if (isNumeric) {
                return isAsc ? Number(cellA) - Number(cellB) : Number(cellB) - Number(cellA);
            }

            return isAsc
                ? cellA.localeCompare(cellB, undefined, { numeric: true, sensitivity: 'base' })
                : cellB.localeCompare(cellA, undefined, { numeric: true, sensitivity: 'base' });
        });

        // Re-append rows in their new order (moves existing DOM nodes without cloning)
        listViewTableBody.append(...rows);
    });
}

function renderSummaryTable() {

    let summaryTableHtml = "";

    const listViewTable = document.getElementById('list-view-table');
    const listViewTableBody = listViewTable.getElementsByTagName("tbody")[0];

    MyApp.occupancyStates.forEach(state => {
        const occupancyStateNameDash = state.name.replace(/\s+/g, "-");
        const className = `occupancy-badge-${occupancyStateNameDash}`;
        summaryTableHtml += `
            <tr>
                <td>
                 <span data-field="occupancy" class="custom-badge occupancy-badge-${occupancyStateNameDash}">
                        <span class="occupancy-icon-${occupancyStateNameDash} twenty-by-twenty-icon"></span>
                        <span class="occupancy-badge-text">
                        ${state.name}
                        </span>
                    </span>
                </td>
                <td id="total-counts-${occupancyStateNameDash}">
                    ${listViewTableBody.getElementsByClassName(className).length}
                </td>

            </tr>
        `;
    });
    return summaryTableHtml
};

function renderRoomsListMode() {

    let buildingCode = "";
    let list = [];

    let listViewTableHtml = "";

    [MyApp.francisPlace2ndFloorList2, MyApp.marianHall1stFloorList2, MyApp.marianHall2ndFloorList2].forEach((layout) => {
        buildingCode = layout[0];
        list = layout.splice(1);
        list.forEach((cell) => {

            listViewTableHtml += makeCellHtmlForList(cell, buildingCode);
        });

    });


    return listViewTableHtml;

    function makeCellHtmlForList(cell, buildingCode) {

        let roomId = MyApp.roomIdByLayoutId[cell];
        let occupancyStateName = "";
        let cleaningStateName = "";
        let occupancyStateNameDash = "";
        let cleaningStateNameDash = "";
        let userInitials = "";
        let userInitialsDash = "";
        let cleaningUserInitials = "";
        let cleaningUserInitialsDash = "";

        let occupancyPriority = "";


        if (MyApp.occupancyForSelectedDate.exists && MyApp.occupancyForSelectedDate.data[roomId]) {
            occupancyStateName = JSON.parse(MyApp.occupancyForSelectedDate.data[roomId])[`stateName`];
            occupancyStateNameDash = occupancyStateName.replace(/\s+/g, "-");
            occupancyPriority = MyApp.occupancyPriorityByName[occupancyStateName];
        }
        if (MyApp.cleaningForSelectedDate.exists && MyApp.cleaningForSelectedDate.data[roomId]) {
            const parsed = JSON.parse(MyApp.cleaningForSelectedDate.data[roomId])
            cleaningStateName = parsed[`stateName`];
            cleaningUserInitials = parsed[`loggedUserInitials`];
            cleaningStateNameDash = cleaningStateName.replace(/\s+/g, "-");
            cleaningUserInitialsDash = cleaningUserInitials.replace(/\s+/g, "-");
        }
        if (MyApp.assignedUsersForSelectedDate.exists && MyApp.assignedUsersForSelectedDate.data[roomId]) {
            userInitials = MyApp.assignedUsersForSelectedDate.data[roomId];
            userInitialsDash = userInitials.replace(/\s+/g, "-");
        }
        let cellHtmlList = ` 
            <tr data-id="${roomId}" class="selectable-row" role="button" data-bs-toggle="button" tabindex="0">
                <td class="ps-2" data-label="Room: ">
                    <span class="fs-5" data-field="room-id">${cell}
                    </span>
                   
                </td>
                <td data-label="Building: ">
                    <span data-field="building">${buildingCode}
                    </span>
                </td>
                
                <td data-label="Occupancy: ">
                    <span class="d-none" data-field="occupancy-priority" id="${roomId}-occupancy-priority">${occupancyPriority}
                    </span>
                    <span data-field="occupancy" class="custom-badge occupancy-badge-${occupancyStateNameDash}" id="${roomId}-occupancy-badge">
                        <span class="occupancy-icon-${occupancyStateNameDash} twenty-by-twenty-icon"></span>
                        <span class="occupancy-badge-text">
                        ${occupancyStateName}
                        </span>
                    </span>
                </td>
                <td data-label="Flags: ">
                    <span data-field="flags" id="${roomId}-flags">
                    </span>
                </td>
                <td data-label="Cleaning: ">
                    <div class="d-flex align-items-center">
                        <span data-field="cleaning" class="custom-badge cleaning-badge-${cleaningStateNameDash}" id="${roomId}-cleaning-badge">
                            <span class="cleaning-icon-${cleaningStateNameDash} twenty-by-twenty-icon"></span>
                            <span class="cleaning-badge-text">
                            ${cleaningStateName}
                            </span>
                        </span>
                        <span id="${roomId}-cleaning-user-list-mode" class="d-inline-flex rounded-circle align-items-center justify-content-center fw-bold small m-1 twenty-four-by-twenty-four user-background-${cleaningUserInitialsDash}">
                            ${cleaningUserInitials}
                        </span>
                    </div>
                </td>
                <td data-label="Assigned to: " class="text-end text-nowrap pe-2">
                     <span id="${roomId}-assigned-user-list-mode" class="fw-bold p-1 user-background-${userInitialsDash}">
                        ${userInitials}
                    </span>
                </td>
            </tr>
           
        `;
        return cellHtmlList;
    }

};
function renderRoomsMapMode() {

    let html = "";
    [MyApp.francisPlace2ndFloorLayout, MyApp.marianHall1stFloorLayout, MyApp.marianHall2ndFloorLayout].forEach((layout) => {
        layout.forEach((list) => {

            if (list.length == 6) {

                html += `
                    <div class="row g-0 row-cols-6 custom-row">
                    
                    `;

                list.forEach(cell => {
                    html += makeCellHtml(cell);
                });
                html += `
                    </div>`;

            } else if (list.length == 1) {
                html += `
                    <div class="row g-0 m-2">
                        <div class="d-block d-md-none"><hr></div>
                        <div class="d-none d-md-block">${list[0]}</div>
                    </div>
                    `;
            }
        });
    });

    return html;

    function makeCellHtml(cell) {

        let cellHtml = "";

        if (cell == "HK") {
            cellHtml = `
                        <div class="col cell-border-margin d-flex justify-content-center align-items-center">
                            <span id="map-view-spinner" class="spinner-border spinner-border-sm text-primary d-none" role="status" aria-hidden="true"></span>
                        </div>
                        `;
        } else if (cell !== "-") {

            let roomId = MyApp.roomIdByLayoutId[cell];
            let occupancyStateName = "";
            let cleaningStateName = "";
            let occupancyStateNameDash = "";
            let cleaningStateNameDash = "";
            let userInitials = "";
            let userInitialsDash = "";
            let cleaningUserInitials = "";
            let cleaningUserInitialsDash = "";

            if (MyApp.occupancyForSelectedDate.exists && MyApp.occupancyForSelectedDate.data[roomId]) {
                occupancyStateName = JSON.parse(MyApp.occupancyForSelectedDate.data[roomId])[`stateName`];
                occupancyStateNameDash = occupancyStateName.replace(/\s+/g, "-");
                occupancyPriority = MyApp.occupancyPriorityByName[occupancyStateName];
            }
            if (MyApp.cleaningForSelectedDate.exists && MyApp.cleaningForSelectedDate.data[roomId]) {
                const parsed = JSON.parse(MyApp.cleaningForSelectedDate.data[roomId])
                cleaningStateName = parsed[`stateName`];
                cleaningUserInitials = parsed[`loggedUserInitials`];
                cleaningStateNameDash = cleaningStateName.replace(/\s+/g, "-");
                cleaningUserInitialsDash = cleaningUserInitials.replace(/\s+/g, "-");
            }
            if (MyApp.assignedUsersForSelectedDate.exists && MyApp.assignedUsersForSelectedDate.data[roomId]) {
                userInitials = MyApp.assignedUsersForSelectedDate.data[roomId];
                userInitialsDash = userInitials.replace(/\s+/g, "-");
            }



            cellHtml = `
                        <div class="col position-relative cell-border-margin">
                            <div class="position-absolute top-0 start-0 w-100 h-100 occupancy-background-${occupancyStateNameDash}" id="${roomId}-occupancy-map-mode" data-id="${occupancyStateName}">
                            </div>
                            <div class="position-absolute top-0 start-0 w-100 h-100 cleaning-background-${cleaningStateNameDash}" id="${roomId}-cleaning-map-mode" data-id="${cleaningStateName}">

                            </div>
                            <div class="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center 
                                occupancy-number-${occupancyStateNameDash} cleaning-number-${cleaningStateNameDash}" id="${roomId}-number-map-mode">
                                <div class="room-number-map-mode d-flex justify-content-center align-items-center">
                                    ${cell}
                                </div>     
                            </div>
                            <div  class="position-absolute top-0 end-0 justify-content-end " data-id="${userInitials}">
                                <div id="${roomId}-assigned-user-map-mode" class="d-inline-flex align-items-center justify-content-center fw-bold small twenty-four-by-twenty-four user-background-${userInitialsDash}">
                                    ${userInitials}
                                </div>
                            
                            </div>
                            <div class="position-absolute bottom-0 end-0 justify-content-end">
                                <div id="${roomId}-cleaning-user-map-mode" class="d-inline-flex rounded-circle align-items-center justify-content-center fw-bold small m-1 twenty-four-by-twenty-four user-background-${cleaningUserInitialsDash}">
                                    ${cleaningUserInitials}
                                </div>
                            </div>
                            <button data-id="${roomId}" class="btn selectable-item position-absolute top-0 start-0 w-100 h-100" data-bs-toggle="button" aria-pressed="false">
                                            
                            </button>
                            
                        </div>
                        `;

        } else {
            cellHtml = `
                        <div class="col cell-no-border-margin">
                        </div>
                        `;
        };
        return cellHtml;
    }

};


