// 1. Using a namespace object (Best Practice)
window.MyApp = {

    occupancyStateByCbrId: {},

    specificSheet: null,
    roomIdByLayoutId: { 1: "Room_1", 2: "Room_2", 3: "Room_3", 4: "Room_4", 5: "Room_5", 6: "Room_6", 7: "Room_7", 8: "Room_8", 9: "Room_9", 10: "Room_10", 11: "Room_11", 12: "Room_12", 13: "Room_13", 14: "Room_14", 16: "Room_16", 17: "Room_17", 18: "Room_18", 19: "Room_19", 20: "Room_20", 21: "Room_21", 22: "Room_22", 23: "Room_23", 24: "Room_24", 25: "Room_25", 26: "Room_26", 28: "Room_28", 29: "Room_29", 30: "Room_30", 31: "Room_31", 32: "Room_32", 33: "Room_33", 34: "Room_34", 35: "Room_35", 36: "Room_36", "ST": "Room_27" },


    francisPlace2ndFloorLayout: [["Francis Place, 2nd Floor:"], ["-", 12, 10, 8, 6, 5], ["-", 11, 9, 7, "-", "-",], ["-", "-", "-", "-", 3, 4], ["-", "-", "-", "-", 1, 2]],

    marianHall1stFloorLayout: [["Marian Hall, 1st Floor:"], [24, 22, 20, 18, "-", 16], [23, 21, 19, 17, "-", "HK"], ["-", "-", "-", "-", 13, 14]],
    marianHall2ndFloorLayout: [["Marian Hall, 2nd Floor:"], [36, 34, 32, 30, "-", 28], [35, 33, 31, 29, "-", "ST"], ["-", "-", "-", "-", 25, 26]],

    francisPlace2ndFloorList: ["Francis Place, 2nd Floor", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],

    marianHall1stFloorList: ["Marian Hall, 1st Floor", 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24],
    marianHall2ndFloorList: ["Marian Hall, 2nd Floor", 25, 26, "ST", 28, 29, 30, 31, 32, 33, 34, 35, 36],

    francisPlace2ndFloorList2: ["FP2", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],

    marianHall1stFloorList2: ["MH1", 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24],
    marianHall2ndFloorList2: ["MH2", 25, 26, "ST", 28, 29, 30, 31, 32, 33, 34, 35, 36],

    dateInput: null,
    dateDisplay: null,
    calendarBtn: null,
    todayBtn: null,
    prevBtn: null,
    nextBtn: null,
    currentDate: undefined,
    selectedDate: undefined,
    localLastUpdated: 0,
    //POLL_INTERVAL: 600000, // 600 seconds = 10 min
    POLL_INTERVAL: 60000, // 60 seconds = 1 min
    MAX_FAILURES: 3,
    pollIntervalId: null,
    consecutiveErrors: 0,
    roomNumberBackgroundOption: undefined,
    // cleaningStateSelectionOption: undefined,
    whiteTextOnDarkBackground: undefined,
    cleaningStateColorArea: undefined,
    cleaningStateColorBorderWidth: undefined,
    selectionBorderColor: undefined,
    selectionBackgroundColor: undefined,

    loggedUserDropdownHtml: null,
    assignUserDropdownHtml: null,
    occupancyDropdownHtml: null,
    cleaningDropdownHtml: null,
    legendHtml: null,

    occupancyStates: {},
    occupancyPriorityByName: {},

    cleaningStates: {},
    assignedUsersForSelectedDate: {},
    occupancyForSelectedDate: {},
    cleaningForSelectedDate: {},

    roomSelection: [],
    toggleMultipleSelection: null,
    buttonMenuDropdowns: [],
    roomButtons: {},

    users: {},
    loggedUserInitials: null,
    loggedUserAvatarColor: null,
};


// let localLastUpdated = 0; // Tracks the freshness of client data

// const POLL_INTERVAL = 600000; // 600 seconds = 10 min
// const MAX_FAILURES = 3;     // Stop polling after 3 failed attempts
// let pollIntervalId = null;
// let consecutiveErrors = 0;
async function startPolling() {
    MyApp.pollIntervalId = setInterval(async () => {
        //retrieveRoomState();
        pollServer();
    }, MyApp.POLL_INTERVAL);
}

function stopPolling() {
    if (MyApp.pollIntervalId) {
        clearInterval(MyApp.pollIntervalId);
        MyApp.pollIntervalId = null;
    }
}

if (!localStorage.getItem("roomNumberBackgroundOption")) {
    MyApp.roomNumberBackgroundOption = "transparent";
    localStorage.setItem("roomNumberBackgroundOption", JSON.stringify(MyApp.roomNumberBackgroundOption));
} else {
    MyApp.roomNumberBackgroundOption = JSON.parse(localStorage.getItem("roomNumberBackgroundOption"));

}

if (!localStorage.getItem("whiteTextOnDarkBackground")) {

    MyApp.whiteTextOnDarkBackground = true;
    localStorage.setItem("whiteTextOnDarkBackground", JSON.stringify(MyApp.whiteTextOnDarkBackground));
} else {
    MyApp.whiteTextOnDarkBackground = JSON.parse(localStorage.getItem("whiteTextOnDarkBackground"));

}
// if (!localStorage.getItem("cleaningStateSelectionOption")) {
//     MyApp.cleaningStateSelectionOption = "dropdownOption";
//     localStorage.setItem("cleaningStateSelectionOption", JSON.stringify(MyApp.cleaningStateSelectionOption));
// } else {
//     MyApp.cleaningStateSelectionOption = JSON.parse(localStorage.getItem("cleaningStateSelectionOption"));

// }
if (!localStorage.getItem("cleaningStateColorArea")) {
    MyApp.cleaningStateColorArea = "borderOption";
    localStorage.setItem("cleaningStateColorArea", JSON.stringify(MyApp.cleaningStateColorArea));
} else {
    MyApp.cleaningStateColorArea = JSON.parse(localStorage.getItem("cleaningStateColorArea"));

}
if (!localStorage.getItem("cleaningStateBorderWidth")) {
    MyApp.cleaningStateBorderWidth = "8";
    localStorage.setItem("cleaningStateBorderWidth", JSON.stringify(MyApp.cleaningStateBorderWidth));
} else {
    MyApp.cleaningStateBorderWidth = JSON.parse(localStorage.getItem("cleaningStateBorderWidth"));

}

if (!localStorage.getItem("selectionBorderColor")) {
    MyApp.selectionBorderColor = "#FD7E14";
    localStorage.setItem("selectionBorderColor", JSON.stringify(MyApp.selectionBorderColor));

    console.log(MyApp.selectionBorderColor)
} else {
    MyApp.selectionBorderColor = JSON.parse(localStorage.getItem("selectionBorderColor"));

}

if (!localStorage.getItem("selectionBackgroundColor")) {
    MyApp.selectionBackgroundColor = "#E8EEF5";
    localStorage.setItem("selectionBackgroundColor", JSON.stringify(MyApp.selectionBackgroundColor));

    console.log(MyApp.selectionBackgroundColor)
} else {
    MyApp.selectionBackgroundColor = JSON.parse(localStorage.getItem("selectionBackgroundColor"));

}


async function pollServer() {
    try {

        const res = await fetch(`/poll?since=${MyApp.localLastUpdated}`);
        const result = await res.json();

        // Only update the UI and local timestamp if new data arrived
        if (result.updated) {
            MyApp.localLastUpdated = result.lastUpdated;
            updateDisplay();
        }

        // Reset error count on success and handle data
        MyApp.consecutiveErrors = 0;
        // handleData(await response.json());

    } catch (error) {
        MyApp.consecutiveErrors++;
        console.error(`Polling failed ${MyApp.consecutiveErrors} time(s).`, error);

        // Stop polling if server is unreachable
        if (MyApp.consecutiveErrors >= MyApp.MAX_FAILURES) {
            stopPolling();
            console.log('Polling stopped: Server is down or unreachable.');
            // const div = document.getElementById("connectivity-message");
            // div.style.display = "flex";
            // div.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
            // document.getElementById("CharOverride-connectivity-message").textContent = 'Lost connection to server'; 
            //document.body.style.backgroundColor = "grey";
        }
    }
}

// Handler to shift days and handle automatic month/year rollovers
async function updateDisplay() {

    const dateString = dateToDateString(MyApp.selectedDate)

    MyApp.occupancyForSelectedDate = await fetchOccupancyByDate(dateString);
    MyApp.cleaningForSelectedDate = await fetchCleaningByDate(dateString);
    MyApp.assignedUsersForSelectedDate = await fetchAssignedUsersByDate(dateString);
    const alertElement = document.getElementById("alert-element");
    if (MyApp.occupancyForSelectedDate.exists) {
        if (alertElement) {
            alertElement.classList.add('d-none');
        }

    } else {
         if (alertElement) {
            alertElement.classList.remove('d-none');
        }

    }

    applyStyles();

};
function updateDateDisplay() {

    if (dateToDateString(MyApp.currentDate) !== dateToDateString(MyApp.selectedDate)) {

        document.getElementById('todayBtn').classList.remove('btn-primary');
        document.getElementById('todayBtn').classList.add('btn-warning');
    } else {
        document.getElementById('todayBtn').classList.add('btn-primary');
        document.getElementById('todayBtn').classList.remove('btn-warning');
    }

    const formattedDate = MyApp.selectedDate.toLocaleDateString('en-US', {
        timeZone: 'America/Denver',
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    MyApp.dateDisplay.textContent = formattedDate;
    MyApp.printTitleDate.textContent = formattedDate;

}


document.addEventListener("DOMContentLoaded", async () => {


    const hash = window.location.hash;

    if (hash) {
        // Find the nav button/link whose data-bs-target matches the hash
        const targetTrigger = document.querySelector(`[data-bs-target="${hash}"]`);

        if (targetTrigger) {
            // Initialize and show the Bootstrap tab
            const tab = new bootstrap.Tab(targetTrigger);
            tab.show();
        }
    }
    //console.log("DOM fully parsed and ready!");


    // const cleaningSelectionModal = document.getElementById('cleaningSelectionModal')
    // if (cleaningSelectionModal) {
    //     cleaningSelectionModal.addEventListener('show.bs.modal', event => {
    //         let modalBodyHtml = "";

    //         // Button that triggered the modal
    //         const button = event.relatedTarget;
    //         // Extract info from data-bs-* attributes
    //         const cell = button.getAttribute('data-bs-cell');
    //         const roomId = button.getAttribute('data-bs-roomId');

    //         const occupancyStateId = document.getElementById(`${roomId}-occupancy`).getAttribute('data-id');
    //         const cleaningStateId = document.getElementById(`${roomId}-cleaning`).getAttribute('data-id');


    //         modalBodyHtml = `<span>Select Cleaning for Room ${cell}</span>`;
    //         if (occupancyStateId === undefined) {
    //             modalBodyHtml += `<span>&nbsp(${MyApp.occupancyStates.find(obj => obj.id == occupancyStateId).state})</span>`;

    //         }
    //         modalBodyHtml += `:`;

    //         modalBodyHtml += `<hr>`;

    //         let cleaningDivsHorizontalForPopup = "";
    //         cleaningDivsHorizontalForPopup += `<div class="py-1 d-flex justify-content-center overflow-auto">`;
    //         MyApp.cleaningStates.forEach(state => {

    //             cleaningDivsHorizontalForPopup += `
    //                 <div class="mx-1 p-1 border border-dark rounded cleaning-background-${state.id} position-relative d-flex justify-content-center align-items-center">
    //                     <span ${state.name}</span>
    //                     <button type="button" class="btn position-absolute top-0 start-0 w-100 h-100" data-bs-dismiss="modal" data-bs-target="#cleaningSelectionModal" 
    //                         aria-label="Close" onclick="changeCleaningState('${roomId}', '${state.name}')">
    //                     </button>         
    //                 </div>  
    //             `;

    //         });
    //         cleaningDivsHorizontalForPopup += `</div>`;


    //         modalBodyHtml += cleaningDivsHorizontalForPopup;
    //         document.getElementById("modalBody").innerHTML = modalBodyHtml;


    //     });
    // }

    MyApp.users = await fetchUsers();
    MyApp.occupancyStates = await fetchOccupancyStates();

    MyApp.occupancyStates.forEach(state => {

        MyApp.occupancyStateByCbrId[state.cbr_id] = state.name;

    });

    MyApp.cleaningStates = await fetchCleaningStates();


    //updateLoggedUser();

    buildStyles();

    document.getElementById('login-dropdown').innerHTML = MyApp.loggedUserDropdownHtml;

    document.getElementById('legend-contents').innerHTML = MyApp.legendHtml;



    renderButtonMenu();

    MyApp.currentDate = new Date();
    MyApp.selectedDate = new Date();

    // MyApp.dateInput = document.getElementById('date-input');

    MyApp.dateInput = document.getElementById('hidden-date');
    MyApp.printTitleDate = document.getElementById('print-title-date');
    MyApp.dateDisplay = document.getElementById('date-display');
    MyApp.calendarBtn = document.getElementById('calendar-btn');


    const dateString = dateToDateString(MyApp.currentDate)

    MyApp.occupancyForSelectedDate = await fetchOccupancyByDate(dateString);
    MyApp.cleaningForSelectedDate = await fetchCleaningByDate(dateString);
    MyApp.assignedUsersForSelectedDate = await fetchAssignedUsersByDate(dateString);


    if (!MyApp.occupancyForSelectedDate.exists) {
        const alertElement = document.getElementById("alert-element");
        if (alertElement) {
            alertElement.classList.remove('d-none');
        }

    }

    renderRooms();

    //const button = document.getElementById("myButton");

    MyApp.prevBtn = document.getElementById('prevBtn');
    MyApp.prevBtn.addEventListener('click', () => {
        MyApp.selectedDate.setDate(MyApp.selectedDate.getDate() - 1);
        updateDateDisplay();
        updateDisplay();

    });

    MyApp.nextBtn = document.getElementById('nextBtn');
    MyApp.nextBtn.addEventListener('click', () => {
        MyApp.selectedDate.setDate(MyApp.selectedDate.getDate() + 1);
        updateDateDisplay();
        updateDisplay();

    });
    MyApp.todayBtn = document.getElementById('todayBtn');
    MyApp.todayBtn.addEventListener('click', () => {
        MyApp.selectedDate.setDate(MyApp.currentDate.getDate());
        updateDateDisplay();
        updateDisplay();

    });


    MyApp.calendarBtn.addEventListener('click', () => {
        if ('showPicker' in HTMLInputElement.prototype) {
            MyApp.dateInput.showPicker();
        } else {
            MyApp.dateInput.focus();
            MyApp.dateInput.click();
        }
    });

    // Format the selected date into a long date string
    MyApp.dateInput.addEventListener('change', (e) => {
        if (!e.target.value) return;

        // Append T00:00:00 to prevent timezone offset shifting the day
        MyApp.selectedDate = new Date(`${e.target.value}T00:00:00`);

        updateDateDisplay();
        updateDisplay();

    });



    updateDateDisplay();

    MyApp.toggleMultipleSelection = document.getElementById('select-multiple');
    MyApp.roomButtons = document.querySelectorAll('.selectable-item, .selectable-row');

    MyApp.buttonMenuDropdowns = document.getElementById('button-menu').querySelectorAll('.dropdown-toggle');

    disableButtonMenuDropdowns();

    const tabElements = document.querySelectorAll('button[data-bs-toggle="tab"]');

    tabElements.forEach(tab => {
        tab.addEventListener('shown.bs.tab', (event) => {
            MyApp.roomButtons.forEach(el => el.classList.remove('active'));
            MyApp.roomSelection = [];
            disableButtonMenuDropdowns();
        });
    });

    // Listen for state changes
    MyApp.toggleMultipleSelection.addEventListener('change', (event) => {

        if (!event.target.checked) {
            MyApp.roomButtons.forEach(el => el.classList.remove('active'));
            MyApp.roomSelection = Array.from(document.querySelectorAll('.selectable-item.active, .selectable-row.active')).map(el => el.dataset.id);

        }
    });


    document.getElementById('map-view').addEventListener('click', function (event) {
        // Check if the clicked element is (or is inside) a toggle button
        const isSelectableItem = event.target.closest('.selectable-item');

        // If the click was outside any toggle button, turn all of them off
        if (!isSelectableItem) {
            MyApp.roomButtons.forEach(el => el.classList.remove('active'));
            MyApp.roomSelection = Array.from(document.querySelectorAll('.selectable-item.active')).map(el => el.dataset.id);

        }
    });

    document.getElementById('list-view').addEventListener('click', function (event) {
        // Check if the clicked element is (or is inside) a toggle button
        const isSelectableItem = event.target.closest('.selectable-row');

        // If the click was outside any toggle button, turn all of them off
        if (!isSelectableItem) {
            MyApp.roomButtons.forEach(el => el.classList.remove('active'));
            MyApp.roomSelection = Array.from(document.querySelectorAll('.selectable-row.active')).map(el => el.dataset.id);

        }
    });

    MyApp.roomButtons.forEach(item => {
        item.addEventListener('click', (e) => {
            // Check for Command (metaKey) on Mac or Control (ctrlKey) on Windows/Linux
            const isMultiSelect = e.metaKey || e.ctrlKey || MyApp.toggleMultipleSelection.checked;
            if (!isMultiSelect) {
                // Clear previous selections if modifier key is not held
                MyApp.roomButtons.forEach(el => {
                    if (el !== item) {
                        el.classList.remove('active');
                        el.setAttribute('aria-pressed', 'false');
                    }
                });
            }

            MyApp.roomSelection = Array.from(document.querySelectorAll('.selectable-item.active, .selectable-row.active')).map(el => el.dataset.id);

            if (MyApp.roomSelection.length !== 0) {
                enableButtonMenuDropdowns();
            } else {
                disableButtonMenuDropdowns();
            }

        });
    });

    startPolling();


});

document.addEventListener('click', function (e) {
    // Check if the clicked element matches your dynamic link class
    if (e.target.matches('.dynamic-tab-link')) {
        e.preventDefault();

        // Get the target tab ID from the link's href (e.g., "#profile")
        const targetId = e.target.getAttribute('href');

        // Find the matching tab button in the nav
        const tabTriggerEl = document.querySelector(`#my-tab button[data-bs-toggle="tab"][data-bs-target="${targetId}"]`);

        if (tabTriggerEl) {
            const tab = bootstrap.Tab.getOrCreateInstance(tabTriggerEl);
            tab.show();
        }
    }
});

const targetDiv = document.getElementById('button-menu');
const tabButtons = document.querySelectorAll('#my-tab button[data-bs-toggle="tab"]');

tabButtons.forEach(button => {
    button.addEventListener('shown.bs.tab', (event) => {
        
        // event.target is the newly activated tab [0.6.2]
        if (event.target.id === 'configuration-tab') {
            targetDiv.classList.add('d-none');
        } else {
            targetDiv.classList.remove('d-none');
        }
    });
});


document.getElementById('configuration-tab').addEventListener('shown.bs.tab', async (event) => {
    const trigger = event.target;
    const targetPane = document.querySelector(trigger.dataset.bsTarget);
    const url = trigger.dataset.url;

    // Prevent re-fetching if already loaded
    if (trigger.dataset.loaded === 'true') return;

    try {
        const response = await fetch('configuration.html');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const html = await response.text();
        targetPane.innerHTML = html;

        //   // Manually execute any <script> tags inside the fetched HTML
        //   targetPane.querySelectorAll('script').forEach(oldScript => {
        //     const newScript = document.createElement('script');

        //     // Copy attributes (e.g., src, type)
        //     Array.from(oldScript.attributes).forEach(attr => {
        //       newScript.setAttribute(attr.name, attr.value);
        //     });

        //     // Copy inline script content
        //     newScript.textContent = oldScript.textContent;

        //     // Replace the inert script with the active one
        //     oldScript.parentNode.replaceChild(newScript, oldScript);
        //   });

        loadDynamicScript('/js/uploads.js');
        loadDynamicScript('/js/parsing.js');
        loadDynamicScript('/js/users.js');
        loadDynamicScript('/js/states.js');
        loadDynamicScript('/js/settings.js');

        // Usage

        // Mark as loaded
        trigger.dataset.loaded = 'true';
    } catch (error) {
        targetPane.innerHTML = `<div class="alert alert-danger">Failed to load content.</div>`;
        console.error(error);
    }
});
async function loadDynamicScript(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const scriptText = await response.text();

    // Create a script element and append it to run the code
    const script = document.createElement('script');
    script.textContent = scriptText;
    document.body.appendChild(script);
}






