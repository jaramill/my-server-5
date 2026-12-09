function buildStyles() {

    if (MyApp.selectionBorderColor) {
        document.documentElement.style.setProperty('--border-color-custom-button', MyApp.selectionBorderColor);
    }
    if (MyApp.selectionBackgroundColor) {
        document.documentElement.style.setProperty('--background-color-custom-button', MyApp.selectionBackgroundColor);
    }

    if (MyApp.roomNumberBackgroundOption === "whiteCircle") {
        document.documentElement.style.setProperty('--number-bg-color', 'white');
        document.documentElement.style.setProperty('--number-text-color', 'black');
        document.documentElement.style.setProperty('--number-bg-radius', '50%');

    } else if (MyApp.roomNumberBackgroundOption === "transparent") {
        document.documentElement.style.setProperty('--number-bg-color', 'transparent');
        document.documentElement.style.setProperty('--number-text-color', 'inherit');

    } else if (MyApp.roomNumberBackgroundOption === "whiteRoundedCorners") {
        document.documentElement.style.setProperty('--number-bg-color', 'white');
        document.documentElement.style.setProperty('--number-text-color', 'black');
        document.documentElement.style.setProperty('--number-bg-radius', '4px');
    }
    

    MyApp.occupancyStates.forEach(state => {

        MyApp.occupancyPriorityByName[`${state.name}`] = state.priority;
    })


    MyApp.specificSheet = document.getElementById("theme-styles").sheet;

    let occupancyForLegend = "";

    occupancyDropdownHtml = "";

    MyApp.occupancyStates.forEach(state => {

        const occupancyStateNameDash = state.name.replace(/\s+/g, "-");

        let cssRule = `
            .occupancy-background-${occupancyStateNameDash} {
                background-color:${state.color};
                transition: background-color 0.5s ease-in-out 0s;    
            }
            `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        if (state.icon_svg) {
            const encodedSvg = encodeURIComponent(state.icon_svg.trim());
            const dataUri = `url("data:image/svg+xml,${encodedSvg}")`;

            cssRule = `
            .occupancy-icon-${occupancyStateNameDash} {
                background-image: ${dataUri};
                background-repeat: no-repeat;
                background-position: center;
                background-size: contain;
            }
            `;
            MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        }

        cssRule = `
            .occupancy-badge-${occupancyStateNameDash} {
                background-color:${state.color};
                transition: background-color 0.5s ease-in-out 0s;  
                color: ${getContrastTextColor(state.color)};
               
            }
            `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        if (MyApp.whiteTextOnDarkBackground) {

            cssRule = `
                .occupancy-number-${occupancyStateNameDash} {
                    color: ${getContrastTextColor(state.color)}; 
            }`;
            MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        }

        cssRule = `
                .occupancy-background-all-${occupancyStateNameDash} {
                    background-color:${state.color};
                    transition: background-color 0.5s ease-in-out 0s;  
                    
                }
                `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);


        occupancyForLegend += `
            <div class="d-flex align-items-center gap-2 my-2">
                <div class="position-relative bigger-legend-color-box">
                    <div class="position-absolute top-0 start-0 w-100 h-100 border legend-background-box"></div>
                    <div class="position-absolute top-0 start-0 w-100 h-100 border occupancy-background-${occupancyStateNameDash}"></div>
                </div>
                <div>${state.name}
                </div>
            </div>
        `;

        occupancyDropdownHtml += `      
             <div class="dropdown-item d-flex align-items-center gap-2 my-1" role="button" onclick="changeState('occupancy', '${state.name}')">
               <div class="position-relative legend-color-box">
                    <div class="position-absolute top-0 start-0 w-100 h-100 legend-background-box"></div>
                    <div class="position-absolute top-0 start-0 w-100 h-100 border occupancy-background-${occupancyStateNameDash}"></div>
                </div>
                <div>
                    ${state.name}
                </div>
            </div>     
        `;

    });

    MyApp.occupancyDropdownHtml = occupancyDropdownHtml;


    let cleaningForLegend = "";

    if (MyApp.cleaningStateColorArea === "borderOption") {
        cleaningForLegend += `<div>(color border only)</div>`

    } else if (MyApp.cleaningStateColorArea === "insideOption") {
        cleaningForLegend += `<div>(color inside border)</div>`

    } else if (MyApp.cleaningStateColorArea === "allAreaOption") {
        cleaningForLegend += `<div>(overlay)</div>`

    }

    cleaningDropdownHtml = "";

    MyApp.cleaningStates.forEach(state => {
        const cleaningStateNameDash = state.name.replace(/\s+/g, "-");

        let cssRule = "";

        if (MyApp.whiteTextOnDarkBackground) {

            cssRule = `
                .cleaning-number-${cleaningStateNameDash} {
                    color: ${getContrastTextColor(state.color)}; 
            }`;
            MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        }

        if (MyApp.cleaningStateColorArea === "borderOption") {
            cssRule = `
                .cleaning-background-${cleaningStateNameDash} {
                    border: ${MyApp.cleaningStateBorderWidth}px solid ${state.color};
                    box-sizing: border-box;
                }
                `;
        } else if (MyApp.cleaningStateColorArea === "insideOption") {
            cssRule = `
                .cleaning-background-${cleaningStateNameDash} {
                    background-color:${state.color};
                    transition: background-color 0.5s ease-in-out 0s;  
                    padding: ${MyApp.cleaningStateBorderWidth}px;           
                    background-clip: content-box;
                }
                `;
        } else if (MyApp.cleaningStateColorArea === "allAreaOption") {
            cssRule = `
                .cleaning-background-${cleaningStateNameDash} {
                    background-color:${state.color};
                    transition: background-color 0.5s ease-in-out 0s;  
                    color: getContrastTextColor(${state.color});
                    font-size: 1.25rem;
                }
                `;
        }
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        if (state.icon_svg) {
            const encodedSvg = encodeURIComponent(state.icon_svg.trim());
            const dataUri = `url("data:image/svg+xml,${encodedSvg}")`;

            cssRule = `
            .cleaning-icon-${cleaningStateNameDash} {
                background-image: ${dataUri};
                background-repeat: no-repeat;
                background-position: center;
                background-size: contain;
            }
            `;
            MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);
        }
        cssRule = `
            .cleaning-badge-${cleaningStateNameDash} {
                background-color:${state.color};
                transition: background-color 0.5s ease-in-out 0s;  
                color: ${getContrastTextColor(state.color)};
               
            }
            `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        cssRule = `
                .cleaning-background-all-${cleaningStateNameDash} {
                    background-color:${state.color};
                    transition: background-color 0.5s ease-in-out 0s;  
                    
                }
                `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);



        cleaningForLegend += `
            <div class="d-flex align-items-center gap-2 my-2">
                <div class="position-relative bigger-legend-color-box">
                    <div class="position-absolute top-0 start-0 w-100 h-100 legend-background-box"></div>
                    <div class="position-absolute top-0 start-0 w-100 h-100 border cleaning-background-all-${cleaningStateNameDash}"></div>    
                </div>
                <div>${state.name}
                </div>
            </div>
        `;


        cleaningDropdownHtml += `          
             <div class="dropdown-item d-flex align-items-center gap-2 my-1" role="button" onclick="changeState('cleaning', '${state.name}')">
               <div class="position-relative legend-color-box">
                    <div class="position-absolute top-0 start-0 w-100 h-100 legend-background-box"></div>
                    <div class="position-absolute top-0 start-0 w-100 h-100 border cleaning-background-all-${cleaningStateNameDash}"></div>
                </div>
                <div>
                    ${state.name}
                </div>
            </div>      
        `;


    });
    cleaningDropdownHtml += `
        <hr class="dropdown-divider">
            
            <button class="dropdown-item" type="button" onclick="changeState('cleaning')">None / Remove state</button>
        `;
    MyApp.cleaningDropdownHtml = cleaningDropdownHtml;

    let assignUserDropdownHtml = "";

    let loggedUserDropdownHtml = "";

    MyApp.users.forEach((user) => {
        const userInitialsDash = user.initials.replace(/\s+/g, "-");
        let cssRule = `
                .user-background-${userInitialsDash} {
                    background-color:${user.avatar_color};
                    color: ${getContrastTextColor(user.avatar_color)};
                    
                }
                `;
        MyApp.specificSheet.insertRule(cssRule, MyApp.specificSheet.cssRules.length);

        assignUserDropdownHtml += `
                
            <div class="dropdown-item d-inline-flex align-items-center gap-2" role="button" onclick="changeAssignedUser('${user.initials}')">
                
                <div class="d-flex align-items-center justify-content-center fw-bold flex-shrink-0 p-1 small user-background-${userInitialsDash}">${user.initials}
                </div>
                <div class="fw-bold text-dark" data-field="name">${user.name}
                </div>
               
            </div>     
        `;

         loggedUserDropdownHtml += `
                
            <div class="dropdown-item d-inline-flex align-items-center gap-2" role="button" onclick="changeLoggedUser('${user.initials}', '${user.avatar_color}')">

                <div class="d-inline-flex rounded-circle align-items-center justify-content-center fw-bold thirty-two-by-thirty-two" 
                    style="background-color: ${user.avatar_color}; color: ${getContrastTextColor(user.avatar_color)}">${user.initials}
                </div>
        
                <div class="fw-bold text-dark" data-field="name">${user.name}
                </div>     
            </div>
        `;

    });

    assignUserDropdownHtml += `
        <hr class="dropdown-divider">
            <button class="dropdown-item" type="button" onclick="changeAssignedUser()">None / Remove User</button>
        `;

  

    MyApp.assignUserDropdownHtml = assignUserDropdownHtml;


    loggedUserDropdownHtml += `
        <hr class="dropdown-divider">
            <button class="dropdown-item" type="button" onclick="logout()">Log out</button>
        `;

    MyApp.loggedUserDropdownHtml =  loggedUserDropdownHtml;

    //document.getElementById('login-dropdown').innerHTML = createLoginDropdownHtml();




    // let occupancyDivsHorizontal = "";
    // occupancyDivsHorizontal += `<div class="p-1 d-flex flex-wrap justify-content-center">`;
    // MyApp.occupancyStates.forEach(state => {

    //     occupancyDivsHorizontal += `
    //             <div class="mx-1 border border-dark rounded occupancy-background-${state.id}">
    //                 <button type="button" class="btn w-100 h-100 d-flex" data-bs-dismiss="modal" data-bs-target="#occupancySelectionModal" 
    //                     aria-label="Close">
    //                     <span>${state.name}</span>
    //                 </button>         
    //             </div>  
    //         `;

    // });
    // occupancyDivsHorizontal += `</div>`;
    // //document.getElementById("occupancy-button-menu").innerHTML = occupancyDivsHorizontal;

    // let cleaningDivsHorizontal = "";
    // cleaningDivsHorizontal += `<div class="p-1 d-flex flex-wrap justify-content-center">`;
    // MyApp.cleaningStates.forEach(state => {

    //     cleaningDivsHorizontal += `
    //             <div class="mx-1 border border-dark rounded cleaning-background-all-${state.id}">
    //                 <button type="button" class="btn w-100 h-100 d-flex" data-bs-dismiss="modal" data-bs-target="#cleaningSelectionModal" 
    //                     aria-label="Close" onclick="changeCleaningState('${MyApp.roomSelection}', '${state.name}')">
    //                     <span>${state.name}</span>
    //                 </button>         
    //             </div>  
    //         `;

    // });
    // cleaningDivsHorizontal += `</div>`;

    //document.getElementById("cleaning-button-menu").innerHTML = cleaningDivsHorizontal;


    let legendHtml = `
            <div class="d-flex pb-2 align-items-center">
                <h6>Legend</h6>
                <button type="button" class="btn-close ms-auto d-print-none" data-bs-toggle="collapse" data-bs-target="#legend-contents" aria-label="Close"></button>
            </div>
            <div class="py-2">
                <h6>Occupancy</h6>
                ${occupancyForLegend}
            </div>
            <div class="py-2">
                <h6>Cleaning</h6>
                ${cleaningForLegend}
            </div>
        
        `;
    MyApp.legendHtml = legendHtml;

};

async function changeState(category, stateName) {

    const timestamp = Date.now();

    if (category == 'cleaning' && dateToDateString(MyApp.currentDate) !== dateToDateString(MyApp.selectedDate)) {
        confirmed = await showConfirmModal("The selected date is different from today, are you sure you want to change state?");
    }
    const spinner1 = document.getElementById(`map-view-spinner`);
    const spinner2 = document.getElementById(`list-view-spinner`);

    MyApp.roomButtons.forEach(el => el.classList.remove('active'));
    MyApp.toggleMultipleSelection.checked = false;

    const roomIdArray = MyApp.roomSelection;
    //if (confirm("Are you sure you want to delete this csv and its data from the occupancy table?")) {
    // Action to take if user clicked OK

    try {
        spinner1.classList.remove("d-none");
        spinner2.classList.remove("d-none");

        const dateString = dateToDateString(MyApp.selectedDate);

        const stateNameUserTimestamp = { "stateName": stateName, "loggedUserInitials": MyApp.loggedUserInitials, "timestamp": timestamp };

        const response = await fetch(`/api/${category}/upsert`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dateString, roomIdArray, stateNameUserTimestamp })
        });

        if (response.ok) {
            const dbResponse = await response.json();
            Object.entries(dbResponse).forEach(([key, value]) => {
                let stateName = "";
                let loggedUserInitials = "";
                if (value) {
                    stateName = JSON.parse(value)[`stateName`];
                    loggedUserInitials = JSON.parse(value)[`loggedUserInitials`];
                }

                updateStyle(category, key, stateName);
                updateUserStyle("cleaning", key, loggedUserInitials);

            });
            //const [[key, value]] = Object.entries(dbResponse);
        } else {
            const errData = await response.json();
            alert(`Error: ${errData.error}`);
        }
    } catch (error) {
        console.error(`Error adding ${category}:`, error);
    } finally {
        spinner1.classList.add("d-none");
        spinner2.classList.add("d-none");
        MyApp.roomSelection = [];
        disableButtonMenuDropdowns();

    }
}

async function changeAssignedUser(userInitials) {

    // if (dateToDateString(MyApp.currentDate) !== dateToDateString(MyApp.selectedDate)) {
    //     confirmed = await showConfirmModal("The selected date is different from today, are you sure you want to change state?");
    // }
    const spinner1 = document.getElementById(`map-view-spinner`);
    const spinner2 = document.getElementById(`list-view-spinner`);

    MyApp.roomButtons.forEach(el => el.classList.remove('active'));
    MyApp.toggleMultipleSelection.checked = false;

    const roomIdArray = MyApp.roomSelection;
    //if (confirm("Are you sure you want to delete this csv and its data from the occupancy table?")) {
    // Action to take if user clicked OK

    try {
        spinner1.classList.remove("d-none");
        spinner2.classList.remove("d-none");

        const dateString = dateToDateString(MyApp.selectedDate);

        const response = await fetch(`/api/assigned-users/upsert`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dateString, roomIdArray, userInitials })
        });

        if (response.ok) {
            const dbResponse = await response.json();
            Object.entries(dbResponse).forEach(([key, value]) => {
                updateUserStyle('assigned', key, value);

            });

            //const [[key, value]] = Object.entries(dbResponse);


        } else {
            const errData = await response.json();
            alert(`Error: ${errData.error}`);
        }
    } catch (error) {
        console.error(`Error adding user:`, error);
    } finally {
        spinner1.classList.add("d-none");
        spinner2.classList.add("d-none");
        MyApp.roomSelection = [];
        disableButtonMenuDropdowns();

    }
}


function updateStyle(category, key, value) {
    let stateNameDash = "";
    if (value !== null) {
        stateNameDash = value.replace(/\s+/g, "-");
    }


    let element = document.getElementById(`${key}-${category}-map-mode`);
    element.classList.forEach(cls => cls.startsWith(`${category}-background`) && element.classList.replace(cls, `${category}-background-${stateNameDash}`));
    element.setAttribute('data-id', value);
    element = document.getElementById(`${key}-number-map-mode`);
    element.classList.forEach(cls => cls.startsWith(`${category}-number`) && element.classList.replace(cls, `${category}-number-${stateNameDash}`));

    const badgeEl = document.getElementById(`${key}-${category}-badge`);

    badgeEl.classList.forEach(cls => cls.startsWith(`${category}-badge`) && badgeEl.classList.replace(cls, `${category}-badge-${stateNameDash}`));

    const iconEl = badgeEl.querySelector(`.sixteen-by-sixteen-icon`);

    iconEl.classList.forEach(cls => cls.startsWith(`${category}-icon`) && iconEl.classList.replace(cls, `${category}-icon-${stateNameDash}`));

    const badgeText = badgeEl.querySelector(`.${category}-badge-text`);

    badgeText.innerText = value;

}



function updateUserStyle(category, key, value) {
    let userInitialsDash = "";
    if (value !== null) {
        userInitialsDash = value.replace(/\s+/g, "-");
    }

    let element = document.getElementById(`${key}-${category}-user-map-mode`);
    element.classList.forEach(cls => cls.startsWith(`user-background`) && element.classList.replace(cls, `user-background-${userInitialsDash}`));
    element.setAttribute('data-id', value);

    element.innerHTML = value;

    element = document.getElementById(`${key}-${category}-user-list-mode`);
    element.classList.forEach(cls => cls.startsWith(`user-background`) && element.classList.replace(cls, `user-background-${userInitialsDash}`));
    element.setAttribute('data-id', value);

    element.innerHTML = value;
}

function updateOccupancyPriority(key, value) {

    let element = document.getElementById(`${key}-occupancy-priority`);

    element.innerText = value;

}

function applyStyles() {

    const mapViewDiv = document.getElementById('map-view');
    //const listViewDiv = document.getElementById("list-view-contents");

    // mapViewDiv.classList.add('fading');
    // listViewDiv.classList.add('fading');

    if (mapViewDiv.textContent.trim() === ""){
        console.log("rooms not rendered yet!")
        return
    }

    for (const roomId of Object.values(MyApp.roomIdByLayoutId)) {
        // console.log(value);
        let occupancyStateName = "";
        let occupancyPriority = "";
        let cleaningStateName = "";
        let userInitials = "";
        let cleaningUserInitials = "";



        if (MyApp.occupancyForSelectedDate.exists && MyApp.occupancyForSelectedDate.data[roomId]) {
            occupancyStateName = JSON.parse(MyApp.occupancyForSelectedDate.data[roomId])[`stateName`];
            occupancyPriority = MyApp.occupancyPriorityByName[occupancyStateName];
        }
        if (MyApp.cleaningForSelectedDate.exists && MyApp.cleaningForSelectedDate.data[roomId]) {
            const parsed = JSON.parse(MyApp.cleaningForSelectedDate.data[roomId])
            cleaningStateName = parsed[`stateName`];
            cleaningUserInitials = parsed[`loggedUserInitials`];
            
        }
        if (MyApp.assignedUsersForSelectedDate.exists && MyApp.assignedUsersForSelectedDate.data[roomId]) {
            userInitials = MyApp.assignedUsersForSelectedDate.data[roomId];
        }

        updateStyle('occupancy', roomId, occupancyStateName, null);
        updateStyle('cleaning', roomId, cleaningStateName, cleaningUserInitials);
        updateUserStyle('assigned', roomId, userInitials);
        updateUserStyle('cleaning', roomId, cleaningUserInitials);
        updateOccupancyPriority(roomId, occupancyPriority)


        const listViewTable = document.getElementById('list-view-table');
        const listViewTableBody = listViewTable.getElementsByTagName("tbody")[0];

        MyApp.occupancyStates.forEach(state => {
            const occupancyStateNameDash = state.name.replace(/\s+/g, "-");
            const className = `occupancy-badge-${occupancyStateNameDash}`;
            document.getElementById(`total-counts-${occupancyStateNameDash}`).innerText = listViewTableBody.getElementsByClassName(className).length;

        });


        // setTimeout(() => {

        //     // 3. Remove class to trigger fade-in transition
        //     mapViewDiv.classList.remove('fading');
        //     listViewDiv.classList.remove('fading');
        // }, 300); // match this to your initial state duration if needed
    }



}
