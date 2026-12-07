async function fetchOccupancyStates() {

    try {
        const response = await fetch(`/api/occupancy-states`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const occupancyStates = await response.json();

        return occupancyStates;
    } catch (error) {
        console.error('Error fetching occupancy states:', error);
    }
};

async function fetchCleaningStates() {

    try {
        const response = await fetch(`/api/cleaning-states`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const cleaningStates = await response.json();

        return cleaningStates;

    } catch (error) {
        console.error('Error fetching cleaning states:', error);
    }
};

async function fetchOccupancyByDate(dateString) {

    try {
        const response = await fetch(`/api/occupancy/${dateString}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const occupancyByRoomId = await response.json();

        return occupancyByRoomId;

    } catch (error) {
        console.error('Error fetching occupancy:', error);
    }
};

async function fetchCleaningByDate(dateString) {

    try {
        const response = await fetch(`/api/cleaning/${dateString}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const cleaningByRoomId = await response.json();

        return cleaningByRoomId;

    } catch (error) {
        console.error('Error fetching cleaning:', error);
    }
};

async function fetchUsers() {

    try {
        const response = await fetch(`/api/users`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const users = await response.json();

        return users;

    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

async function fetchAssignedUsersByDate(dateString) {

    try {
        const response = await fetch(`/api/assigned-users/${dateString}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const cleaningByRoomId = await response.json();

        return cleaningByRoomId;

    } catch (error) {
        console.error('Error fetching cleaning:', error);
    }
};

function dateToDateString(date) {
    // return date.toLocaleDateString('en-US', {
    //     timeZone: 'America/Denver',
    //     //weekday: 'short', 
    //     year: 'numeric',
    //     month: 'short',
    //     day: 'numeric'
    // });

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`; // e.g., "2026-12-01"
}

function getContrastTextColor(hexColor) {
    // Remove '#' if present and expand 3-digit hex (e.g., #03F -> 0033FF)
    let hex = hexColor.replace('#', '');
    if (hex.length === 3) {
        hex = hex.split('').map(char => char + char).join('');
    }

    // Convert to RGB
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // Calculate YIQ brightness (0 to 255)
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;

    // Return black for bright backgrounds, white for dark backgrounds
    return yiq >= 128 ? '#000000' : '#ffffff';
}

function disableButtonMenuDropdowns() {
    MyApp.buttonMenuDropdowns.forEach(btn => {
        btn.classList.add('disabled');
        btn.setAttribute('aria-disabled', 'true');
    });
}
function enableButtonMenuDropdowns() {
    MyApp.buttonMenuDropdowns.forEach(btn => {
        btn.classList.remove('disabled');
        btn.setAttribute('aria-disabled', 'false');
    });
}


function changeLoggedUser(userInitials, avatarColor) {

    MyApp.loggedUserInitials = userInitials,
    MyApp.loggedUserAvatarColor= avatarColor;

    //localStorage.setItem("loggedUser", JSON.stringify(value));
    if (!localStorage.getItem("loggedUserInitials")) {
        localStorage.setItem("loggedUserInitials", JSON.stringify(userInitials));
    }
    if (!localStorage.getItem("loggedUserAvatarColor")) {
        localStorage.setItem("loggedUserAvatarColor", JSON.stringify(avatarColor));
    }

    let element = document.getElementById(`login-btn`);
    element.innerText = "";
    element.classList.remove('btn-primary');
    element.classList.add('border-0');
    let html = `
     <div class="d-inline-flex rounded-circle align-items-center justify-content-center fw-bold thirty-two-by-thirty-two"
        style="background-color: ${avatarColor}; color: ${getContrastTextColor(avatarColor)}">${userInitials}
    </div>
    `;
    element.innerHTML = html;
}

function logout() {

     MyApp.loggedUserInitials = null;
     MyApp.loggedUserAvatarColor = null;

    //localStorage.setItem("loggedUser", JSON.stringify(value));
  
    localStorage.removeItem("loggedUserInitials");
    localStorage.removeItem("loggedUserAvatarColor");

    let element = document.getElementById(`login-btn`);
    element.innerHTML = null;
    element.innerText = "Login";
    element.classList.add('btn-primary');
    element.classList.remove('border-0');
    

}

function updateLoggedUser(){
     if (localStorage.getItem("loggedUserInitials") && localStorage.getItem("loggedUserAvatarColor")) {
        MyApp.loggedUserInitials =  JSON.parse(localStorage.getItem("loggedUserInitials"));
        MyApp.loggedUserAvatarColor =  JSON.parse(localStorage.getItem("loggedUserAvatarColor"));
        changeLoggedUser(MyApp.loggedUserInitials, MyApp.loggedUserAvatarColor);
    }
}

function createLoginDropdownHtml(){
    let loggedUserDropdownHtml = "";
    MyApp.users.forEach((user) => {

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

    loggedUserDropdownHtml += `
        <hr class="dropdown-divider">
            <button class="dropdown-item" type="button" onclick="logout()">Log out</button>
        `;

    return loggedUserDropdownHtml;

}