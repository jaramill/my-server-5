const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { emitWarning } = require('process');

const cron = require('node-cron');

const app = express();
const port = process.env.PORT || 3000;

const roomIdByLayoutId = { 1: "Room_1", 2: "Room_2", 3: "Room_3", 4: "Room_4", 5: "Room_5", 6: "Room_6", 7: "Room_7", 8: "Room_8", 9: "Room_9", 10: "Room_10", 11: "Room_11", 12: "Room_12", 13: "Room_13", 14: "Room_14", 16: "Room_16", 17: "Room_17", 18: "Room_18", 19: "Room_19", 20: "Room_20", 21: "Room_21", 22: "Room_22", 23: "Room_23", 24: "Room_24", 25: "Room_25", 26: "Room_26", 28: "Room_28", 29: "Room_29", 30: "Room_30", 31: "Room_31", 32: "Room_32", 33: "Room_33", 34: "Room_34", 35: "Room_35", 36: "Room_36", "ST": "Room_27" };


function getRecord(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row); // Returns the matching object, or undefined if not found
            }
        });
    });
}
function getAllRecords(sql) {
    return new Promise((resolve, reject) => {
        db.all(sql, [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows); // Returns the matching object, or undefined if not found
            }
        });
    });
}

async function assignSticky() {
    console.log('Running daily task at 1:00 AM...');

    const timestamp = Date.now();
    const today = new Date();


    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const cleaningForYesterday = await getRecord(`SELECT * FROM cleaning WHERE date = ?`, [dateToDateString(yesterday)]);

    const cleaningStates = await getAllRecords(`SELECT * FROM cleaning_states`);

    const stickyStates = cleaningStates.filter(state => state.sticky === "true").map(item => item.name);

    const cleaningForToday = await getRecord(`SELECT * FROM cleaning WHERE date = ?`, [dateToDateString(today)]);
 
    if (cleaningForYesterday) {
        for (const room of Object.values(roomIdByLayoutId)) {
            console.log(room);
            const parsed = JSON.parse(cleaningForYesterday[room]);
            if (parsed && parsed['stateName'] && stickyStates.includes(parsed['stateName'])) {
                if (!cleaningForToday || (cleaningForToday && !cleaningForToday[room]) || (cleaningForToday && !JSON.parse(cleaningForToday[room])['stateName'])) {

                    const stateNameUserTimestamp = { "stateName":   parsed['stateName'], "loggedUserInitials": parsed['loggedUserInitials'], "timestamp": parsed['timestamp'] };

                    const sql = `INSERT into cleaning (date, ${room}) VALUES (?, ?) ON CONFLICT (date) DO UPDATE SET ${room} = excluded.${room} RETURNING ${room}`;

                    getRecord(sql, [dateToDateString(today), JSON.stringify(stateNameUserTimestamp)]);

                }

            }

        }

    }
}

    // Test
    //const timerId = setTimeout(assignSticky, 15000);
    // Schedule a task to run every day at 9:00 AM
    cron.schedule('0 1 * * *', async () => {

        assignSticky();
    }, {
        timezone: "America/Denver" // Optional: ensures it runs in your local timezone
    });


    // Middleware to parse JSON bodies
    app.use(express.json());

    // Expose the bootstrap-icons folder to a public URL path
    //app.use('/icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons/font')));


    // Initialize SQLite Database (Using ':memory:' for demo, use 'users.db' to persist data)
    const db = new sqlite3.Database(':memory:', (err) => {
        if (err) {
            console.error('Error opening database:', err.message);
        } else {
            console.log('Connected to the in-memory SQLite database.');
            initializeDatabase();
        }
    });


    // Create table and insert seed data
    function initializeDatabase() {
        db.serialize(() => {
            db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                initials TEXT NOT NULL UNIQUE,
                avatar_color TEXT
            );
        `);
            db.run(`
          CREATE TABLE IF NOT EXISTS csvs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                csv_name TEXT NOT NULL,
                csv_month TEXT NOT NULL UNIQUE,
                csv_data BLOB NOT NULL,
                csv_date_generated TEXT,
                date_modified TEXT DEFAULT CURRENT_TIMESTAMP    
            );
        `);

            db.run(`
           CREATE TABLE IF NOT EXISTS occupancy (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL UNIQUE,
                Room_1 TEXT,
                Room_2 TEXT,
                Room_3 TEXT,
                Room_4 TEXT,
                Room_5 TEXT,
                Room_6 TEXT,
                Room_7 TEXT,
                Room_8 TEXT,
                Room_9 TEXT,
                Room_10 TEXT,
                Room_11 TEXT,
                Room_12 TEXT,
                Room_13 TEXT,
                Room_14 TEXT,
                Room_16 TEXT,
                Room_17 TEXT,
                Room_18 TEXT,
                Room_19 TEXT,
                Room_20 TEXT,
                Room_21 TEXT,
                Room_22 TEXT,
                Room_23 TEXT,
                Room_24 TEXT,
                Room_25 TEXT,
                Room_26 TEXT,
                Room_28 TEXT,
                Room_29 TEXT,
                Room_30 TEXT,
                Room_31 TEXT,
                Room_32 TEXT,
                Room_33 TEXT,
                Room_34 TEXT,
                Room_35 TEXT,
                Room_36 TEXT,
                Room_27 TEXT
            );
        `);
            db.run(`
           CREATE TABLE IF NOT EXISTS cleaning (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL UNIQUE,
                Room_1 TEXT,
                Room_2 TEXT,
                Room_3 TEXT,
                Room_4 TEXT,
                Room_5 TEXT,
                Room_6 TEXT,
                Room_7 TEXT,
                Room_8 TEXT,
                Room_9 TEXT,
                Room_10 TEXT,
                Room_11 TEXT,
                Room_12 TEXT,
                Room_13 TEXT,
                Room_14 TEXT,
                Room_16 TEXT,
                Room_17 TEXT,
                Room_18 TEXT,
                Room_19 TEXT,
                Room_20 TEXT,
                Room_21 TEXT,
                Room_22 TEXT,
                Room_23 TEXT,
                Room_24 TEXT,
                Room_25 TEXT,
                Room_26 TEXT,
                Room_28 TEXT,
                Room_29 TEXT,
                Room_30 TEXT,
                Room_31 TEXT,
                Room_32 TEXT,
                Room_33 TEXT,
                Room_34 TEXT,
                Room_35 TEXT,
                Room_36 TEXT,
                Room_27 TEXT
            );
        `);
            db.run(`
           CREATE TABLE IF NOT EXISTS assigned_users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL UNIQUE,
                Room_1 TEXT,
                Room_2 TEXT,
                Room_3 TEXT,
                Room_4 TEXT,
                Room_5 TEXT,
                Room_6 TEXT,
                Room_7 TEXT,
                Room_8 TEXT,
                Room_9 TEXT,
                Room_10 TEXT,
                Room_11 TEXT,
                Room_12 TEXT,
                Room_13 TEXT,
                Room_14 TEXT,
                Room_16 TEXT,
                Room_17 TEXT,
                Room_18 TEXT,
                Room_19 TEXT,
                Room_20 TEXT,
                Room_21 TEXT,
                Room_22 TEXT,
                Room_23 TEXT,
                Room_24 TEXT,
                Room_25 TEXT,
                Room_26 TEXT,
                Room_28 TEXT,
                Room_29 TEXT,
                Room_30 TEXT,
                Room_31 TEXT,
                Room_32 TEXT,
                Room_33 TEXT,
                Room_34 TEXT,
                Room_35 TEXT,
                Room_36 TEXT,
                Room_27 TEXT
            );
        `);
            db.run(`
           CREATE TABLE IF NOT EXISTS notes (
                Room_1 TEXT,
                Room_2 TEXT,
                Room_3 TEXT,
                Room_4 TEXT,
                Room_5 TEXT,
                Room_6 TEXT,
                Room_7 TEXT,
                Room_8 TEXT,
                Room_9 TEXT,
                Room_10 TEXT,
                Room_11 TEXT,
                Room_12 TEXT,
                Room_13 TEXT,
                Room_14 TEXT,
                Room_16 TEXT,
                Room_17 TEXT,
                Room_18 TEXT,
                Room_19 TEXT,
                Room_20 TEXT,
                Room_21 TEXT,
                Room_22 TEXT,
                Room_23 TEXT,
                Room_24 TEXT,
                Room_25 TEXT,
                Room_26 TEXT,
                Room_28 TEXT,
                Room_29 TEXT,
                Room_30 TEXT,
                Room_31 TEXT,
                Room_32 TEXT,
                Room_33 TEXT,
                Room_34 TEXT,
                Room_35 TEXT,
                Room_36 TEXT,
                Room_27 TEXT
            );
        `);

            db.run(`
          CREATE TABLE IF NOT EXISTS occupancy_states (
                id INTEGER PRIMARY KEY AUTOINCREMENT,  
                name TEXT NOT NULL UNIQUE, 
                color TEXT, 
                icon_filename TEXT,
                icon_svg TEXT,
                cbr_id TEXT,
                priority TEXT, 
                sticky TEXT
            );
        `);

            db.run(`
          CREATE TABLE IF NOT EXISTS cleaning_states (
                id INTEGER PRIMARY KEY AUTOINCREMENT,  
                name TEXT NOT NULL UNIQUE, 
                color TEXT, 
                icon_filename TEXT,
                icon_svg TEXT,
                cbr_id TEXT,
                priority TEXT, 
                sticky TEXT 
            );
        `);

            stmt = db.prepare("INSERT INTO users (name, initials, avatar_color) VALUES (?, ?, ?)");
            stmt.run("Admin", "AD", "#6c757d");
            stmt.run("Alice Smith", "AS", "#4682B4");
            stmt.run("Bob Smith", "BS", "#FF00FF");
            stmt.finalize();

            const turnoverIconFilename = 'variety-tritone-bordered-icons-color-exclamation.svg';
            const turnoverIconSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><g transform="translate(200, 200) translate(-225, -225) scale(0.87890625) translate(-144, -144)" fill="#000"><path xmlns="http://www.w3.org/2000/svg" d="m4e2 223.66c-37.734.0-72.84 11.828-101.55 31.961-2.1914 1.5469-3.6797 3.8984-4.1367 6.5391-.46094 2.6445.15234 5.3594 1.6953 7.5508 3.2188 4.5664 9.5273 5.6602 14.094 2.4414 25.461-17.855 56.402-28.34 89.898-28.34 86.562.0 156.18 69.793 156.18 156.18.0 11.914-3.3711 28.609-6.2969 38.57l-41.723-45.5c-2.0391-2.2578-4.9922-3.4727-8.0312-3.3047-3.9258.20703-7.3711 2.6836-8.8242 6.3359-1.4531 3.6523-.65234 7.8164 2.0547 10.668l55.422 60.457c1.9062 2.0625 4.5898 3.2344 7.3984 3.2344 2.8086.0 5.4922-1.1719 7.3984-3.2344l55.422-60.457c3.7539-4.0898 3.4922-10.449-.58203-14.219-4.0742-3.7734-10.43-3.5391-14.219.51953l-30.387 33.223c1.5547-8.5273 2.5195-17.652 2.5195-26.293.0-97.254-78.898-176.34-176.33-176.34zm0 85.648c-27.684.0-50.383 22.586-50.383 50.223.0 11.004 3.5742 21.582 9.6055 30.387-27.988 16.066-49.91 45.023-49.91 80.609.0 5.5664 4.5117 10.078 10.078 10.078h120.91c2.6953.035156 5.2969-1.0078 7.2148-2.9023 1.9219-1.8945 3.0039-4.4766 3.0039-7.1758.0-2.6953-1.082-5.2812-3.0039-7.1758-1.918-1.8945-4.5195-2.9375-7.2148-2.8984h-109.11c4.2656-26.582 23.586-48.805 47.391-58.57 3.3203-1.3125 5.6953-4.2852 6.2461-7.8125.54688-3.5273-.80859-7.0859-3.5703-9.3477-6.0273-5.0391-11.492-16.262-11.492-25.191.0-16.703 13.395-30.07 30.23-30.07 16.832.0 30.227 13.367 30.227 30.07.0 8.9297-5.4609 20.152-11.492 25.191-2.7617 2.2617-4.1172 5.8203-3.5664 9.3477.54688 3.5273 2.9219 6.5 6.2422 7.8125 26.824 11.004 49.121 37.5 49.121 68.645-.039062 2.6992 1.0078 5.2969 2.9023 7.2188 1.8906 1.9219 4.4766 3 7.1758 3 2.6953.0 5.2812-1.0781 7.1758-3 1.8906-1.9219 2.9375-4.5195 2.8984-7.2188.0-35.586-21.918-64.543-49.906-80.609 6.0273-8.8047 9.6016-19.383 9.6016-30.387.0-27.637-22.695-50.223-50.379-50.223zM243.03 329.46c-2.5234.18359-4.8828 1.3086-6.6133 3.1484l-55.418 60.457c-3.7539 4.0898-3.4961 10.449.57812 14.219 4.0742 3.7695 10.434 3.5391 14.219-.51953l30.387-33.223c-1.5781 8.6289-2.5195 17.73-2.5195 26.453.0 97.254 78.902 176.33 176.34 176.33 37.73.0 72.84-11.984 101.55-32.117 4.5664-3.2188 5.6602-9.5273 2.4414-14.09-3.2188-4.5664-9.5273-5.6602-14.09-2.4414-25.465 17.855-56.402 28.496-89.898 28.496-86.566.0-156.18-69.793-156.18-156.18.0-11.918 3.375-28.566 6.2969-38.574l41.723 45.344c3.7891 4.0586 10.145 4.2891 14.223.51953 4.0742-3.7695 4.332-10.129.57812-14.219l-55.418-60.457c-2.1055-2.2422-5.1211-3.4023-8.1875-3.1484z" fill="red"/></g></svg>  ';

            const checkoutIconFilename = 'kebek-collection-of-humans-and-activities-exit.svg';
            const checkoutIconSVG = '<svg fill="#000" width="800" height="800" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><g><path d="m593.46 266.99c-1.5117 17.129-16.625 29.223-33.25 27.711-17.129-1.5117-29.223-16.625-27.711-33.25 1.5117-17.129 16.625-29.223 33.25-27.711 16.629 1.5117 29.223 16.625 27.711 33.25z"/><path d="m578.85 387.4-2.5195 30.23-.50391 4.5352c-.50391 4.0312-1.5117 7.5586-3.0234 11.082l10.078 17.129c8.0625 13.602 25.191 18.137 38.793 10.578zm-45.848 79.602c-5.543-4.0312-9.5742-10.078-11.586-16.625l-12.594-46.855-1.0078 13.098c-1.0078 10.078 3.0234 20.152 10.578 27.207l-5.543 64.488-50.383 59.953c-7.0508 8.0625-6.043 20.656 2.5195 28.215l15.617 13.098 71.539-85.145.50391-3.5273zm34.762-28.715c1.5117-2.0156 2.5195-4.5352 3.5273-7.0547 1.0078-3.0234 2.0156-6.0469 2.0156-9.0703l.50391-4.5352 3.0234-33.754 3.5273-42.824c1.5117-23.176-12.09-34.258-30.23-35.77-18.137-1.5117-33.754 6.0469-35.77 30.23v4.0312l3.5273-12.594c0-.50391.50391-1.0078 1.5117-1.0078.50391.0 1.0078.50391 1.0078 1.0078v.50391l-7.0547 25.191-6.5508 23.68c-1.0078 4.0312-1.0078 8.0625.0 12.09l2.5195 9.0703-.50391 3.5273.50391-3.5273 14.105 52.395c1.5117 5.0391 4.0312 9.5742 8.0625 13.098 5.0391 5.0391 12.09 7.5586 19.648 8.0625 2.5195.0 5.0391-.50391 7.5586-1.0078l-23.68-87.664 15.113-55.922c0-.50391.50391-1.0078 1.0078-1.0078s1.0078.50391 1.0078 1.0078v.50391l-14.609 54.914 23.176 87.16v1.5117c-.50391.50391-.50391 1.0078-1.5117 1.0078-7.5586 2.0156-16.121 1.0078-23.176-3.0234l17.129 46.352 2.5195 6.0469v80.605c0 11.082 9.0703 20.152 20.152 20.152h20.152v-107.31z"/><path d="m294.2 194.95s-.50391.0.0.0c-.50391-.50391-.50391-.50391-.50391-1.0078-.50391.0-1.0078-.50391-1.5117-.50391h-.50391l-110.84-15.113c-1.0078.0-2.5156 1.0039-2.5156 2.0117v.50391 438.31c0 1.5156 1.0039 2.5234 2.5156 2.5234h.50391l110.84-15.113h.50391c.50391.0 1.0078-.50391 1.0078-.50391s0-.50391.50391-.50391v-.50391-1.0078-408.09-1.0078zm-5.0391 406.57h-105.8V198.47h105.8z"/><path d="m368.76 457.94c-.50391.0-1.5117-.50391-2.0156-.50391l-19.648-19.648c-1.0078-1.0078-1.0078-2.5195.0-3.5273l17.633-17.633h-37.785c-1.5117.0-2.5195-1.0078-2.5195-2.5195v-27.711c0-1.5117 1.0078-2.5195 2.5195-2.5195h37.785l-17.633-17.633c-1.0078-1.0078-1.0078-2.5195.0-3.5273l19.648-19.648c1.0078-1.0078 2.5195-1.0078 3.5273.0l55.418 55.418c1.0078 1.0078 1.0078 2.5195.0 3.5273l-55.418 55.418c0 .003906-.50391.50781-1.5117.50781zm-15.617-22.168 16.121 16.121 51.391-51.891-51.895-51.895-16.121 16.121 20.152 20.152c1.0078 1.0078 1.0078 2.5195.0 3.5273-.50391.50391-1.0078.50391-2.0156.50391h-41.312v22.672h41.312c1.5117.0 2.5195 1.0078 2.5195 2.5195.0.50391-.50391 1.5117-.50391 2.0156z"/></g></svg>';

            const occupiedIconFilename = 'humanities-individual.svg';
            const occupiedIconSVG = '<svg fill="#000" width="800" height="800" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m359.7 601.52h80.609V480.61c24.18.0 40.305-16.125 40.305-40.305v-80.609c0-36.277-32.246-60.457-80.609-60.457-48.367.0-80.609 24.18-80.609 60.457v80.609c0 24.18 16.121 40.305 40.305 40.305zm40.305-322.44c24.18.0 40.305-16.125 40.305-40.305.0-24.184-16.125-40.305-40.305-40.305-24.184.0-40.305 16.121-40.305 40.305.0 24.18 16.121 40.305 40.305 40.305z" fill-rule="evenodd"/></svg>';

            const vacantIconFilename = 'home-assistant-outlined-icons-empty-bed.svg';
            const vacantIconSVG = '<svg fill="#000" width="800" height="800" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m602.35 394.45-196.8-196.8c-3.0703-3.0508-8.0273-3.0508-11.098.0l-196.8 196.8c-2.2617 2.2461-2.9453 5.6328-1.7305 8.5781 1.2227 2.9375 4.0977 4.8516 7.2812 4.8438h47.23v188.93c0 2.0859.82812 4.0898 2.3047 5.5664 1.4766 1.4727 3.4805 2.3047 5.5664 2.3047h98.402c2.0859.0 4.0898-.83203 5.5664-2.3047 1.4766-1.4766 2.3047-3.4805 2.3047-5.5664v-110.21h70.848v110.21c0 2.0859.83203 4.0898 2.3047 5.5664 1.4766 1.4727 3.4805 2.3047 5.5664 2.3047h98.402c2.0859.0 4.0898-.83203 5.5664-2.3047 1.4766-1.4766 2.3047-3.4805 2.3047-5.5664v-188.93h47.234c3.1797.007812 6.0547-1.9062 7.2812-4.8438 1.2109-2.9453.52734-6.332-1.7344-8.5781zm-60.652-2.3242c-4.3477.0-7.8711 3.5273-7.8711 7.875v188.93l-82.656-.003907v-110.21c0-2.0859-.83203-4.0898-2.3086-5.5664-1.4766-1.4766-3.4766-2.3047-5.5664-2.3047h-86.59c-4.3477.0-7.8711 3.5234-7.8711 7.8711v110.21h-82.656v-188.93c0-2.0898-.83203-4.0898-2.3086-5.5664-1.4766-1.4766-3.4766-2.3086-5.5664-2.3086h-36.094l177.79-177.79 177.79 177.79z"/></svg>';

            const maintenanceFilename = 'search-engine-optimization-search-engine-marketing-maintenance-contractor.svg';
            const maintenanceIconSVG = '<svg fill="#000" width="800" height="800" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m504.92 543.03c-3.9258-3.9414-3.9258-10.324-.003906-14.254 3.9414-3.9336 10.316-3.9414 14.262-.003906 3.9141 3.9297 3.9141 10.316.0 14.246-3.9453 3.9297-10.324 3.9414-14.258.011719zm8.5156-223.36-76.75 76.742 107.43 107.43c17.672 17.68 17.68 46.438-.011719 64.125-17.672 17.672-46.438 17.668-64.121-.003906l-93.16-93.176-91.91 91.91c-5.4023 5.3945-13.383 7.2812-20.625 4.8711l-21.371-7.125c-2.9727-.99219-5.668-2.6562-7.8789-4.8711l-7.125-7.125c-2.2109-2.2109-3.8789-4.9141-4.8672-7.8789l-7.1289-21.371c-2.4141-7.2383-.52344-15.219 4.8711-20.625l91.91-91.91-12.93-12.93c-25.914 4.8828-53.07-3.1836-72.016-22.141-22.188-22.164-29.461-55.539-18.547-85.023 1.0273-2.7656 2.625-5.2305 4.6484-7.25 2.6836-2.6836 6.1211-4.6016 9.9492-5.4375 6.707-1.4648 13.699.58594 18.555 5.4414l24.574 24.582 7.125-7.125-24.582-24.582c-4.8555-4.8516-6.9062-11.848-5.4414-18.559.83984-3.8242 2.7539-7.2539 5.4414-9.9453 2.0195-2.0234 4.4883-3.6211 7.2461-4.6445 29.477-10.914 62.855-3.6367 85.031 18.539 18.953 18.965 27.016 46.117 22.133 72.02l27.188 27.18 76.746-76.746v-13.027c0-6.8984 3.5234-13.305 9.3398-17.004l39.18-24.934c7.9688-5.0742 18.391-3.9297 25.07 2.7461l14.254 14.254c6.6758 6.6758 7.8242 17.105 2.7461 25.07l-24.934 39.18c-3.6992 5.8125-10.105 9.3398-17.004 9.3398l-13.031.003906zm-8.3477-20.152h21.371l24.938-39.18-14.254-14.254-39.18 24.938v21.371l-114 114-21.375-7.125-117.57 117.56 7.1289 21.375 7.125 7.125 21.371 7.125 117.56-117.56-7.125-21.375zm-189.33 75.715 28.305 28.309 11.406-11.406c2.6992-2.6953 6.6875-3.6406 10.309-2.4336l15.469 5.1523 12.695-12.695-42.559-42.559c7.9492-21.484 3.3555-46.527-13.887-63.766-17.242-17.242-42.293-21.844-63.773-13.891l38.832 38.832-35.625 35.625-38.828-38.84c-7.9609 21.488-3.3594 46.535 13.891 63.773 17.242 17.254 42.285 21.84 63.766 13.898zm214.11 142.86-114.55-114.55-12.695 12.695 5.1523 15.469c1.2031 3.6211.26172 7.6133-2.4336 10.312l-11.406 11.402 100.3 100.29c9.8359 9.8359 25.789 9.8359 35.621.003906.0-.003906.0-.003906.003906-.003906l.003906-.003907c9.8359-9.832 9.8359-25.785.003907-35.617z"/></svg>';

            stmt = db.prepare("INSERT INTO occupancy_states (name, color, icon_filename, icon_svg, cbr_id, priority, sticky) VALUES (?, ?, ?, ?, ?, ?, ?)");
            stmt.run("Turnover", "#8c68cd", turnoverIconFilename, turnoverIconSVG, "XY", "1", "false");
            stmt.run("Check Out", "#3d8bfd", checkoutIconFilename, checkoutIconSVG, "XX", "2", "false");
            stmt.run("Vacant", "#ffffff", vacantIconFilename, vacantIconSVG, "-", "3", "false");
            stmt.run("Occupied", "#a3cfbb", occupiedIconFilename, occupiedIconSVG, "X", "4", "false");
            //stmt.run("X", 3, "Accommodation booked; at least one booking is staying at least one more night", "Occupied", "OCC", "#479f76", "false");
            stmt.run("Maintenance", "#adb5bd", maintenanceFilename, maintenanceIconSVG, "n/a", "5", "false")


            const cleaningInProgressIconFilename = 'party-and-celebration-icons-broom-red.svg';
            const cleaningInProgressIconSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs xmlns="http://www.w3.org/2000/svg"><clipPath><path d="m148.09 148.09H651.9V651.9H148.09z"/></clipPath></defs><g transform="translate(200, 200) translate(-200, -200) scale(0.78125) translate(-144, -144)"><g xmlns="http://www.w3.org/2000/svg" clip-path="url(#red-broom)" fill="red"><path d="m642.46 157.54c-12.594-12.594-33.586-12.594-46.184.0l-167.94 167.94c-12.594.0-24.141 5.2461-32.539 13.645l-7.3477 7.3477c-36.734-19.941-67.176-4.1992-78.719 6.2969-46.184 39.887-103.91 88.168-153.24 101.81-3.1484 1.0508-5.2461 3.1484-7.3477 6.2969-1.0508 3.1484-1.0508 6.2969.0 9.4453 20.992 38.836 47.23 72.422 76.621 102.86 30.438 30.438 64.027 55.629 102.86 77.672 2.0977 1.0508 12.594 5.2461 15.742-8.3984 2.0977-46.184 47.23-99.711 96.562-150.09 20.992-20.992 24.141-53.531 10.496-78.719l8.3984-8.3984c8.3984-8.3984 13.645-19.941 13.645-32.539l167.94-167.94c13.648-13.637 13.648-34.629 1.0547-47.227zM427.29 476.62c-47.23 48.281-91.316 98.664-100.76 146.95-10.496-6.2969-20.992-13.645-31.488-20.992 7.3477-15.742 19.941-35.688 40.934-59.828 4.1992-4.1992 3.1484-11.547-1.0508-14.695-4.1992-4.1992-11.547-3.1484-14.695 1.0508-19.941 24.141-33.586 43.035-41.984 59.828-10.496-8.3984-19.941-16.793-28.34-25.191l64.027-64.027c4.1992-4.1992 4.1992-10.496.0-14.695-4.1992-4.1992-10.496-4.1992-14.695.0l-64.027 64.027c-9.4453-9.4453-17.844-18.895-26.238-29.391 24.141-14.695 52.48-36.734 90.266-70.324 4.1992-4.1992 5.2461-10.496 1.0508-14.695-4.1992-4.1992-10.496-5.2461-14.695-1.0508-36.734 32.539-66.125 55.629-88.168 69.273-7.3477-10.496-14.695-22.043-22.043-33.586 49.332-17.844 101.81-60.879 147.99-101.81 8.3984-7.3477 18.895-11.547 30.438-11.547 10.496.0 19.941 3.1484 28.34 10.496l49.332 49.332c12.602 18.898 11.551 45.137-4.1914 60.883zm12.594-80.82-35.688-35.688 6.2969-6.2969c9.4453-9.4453 26.238-9.4453 35.688.0 5.2461 5.2461 7.3477 11.547 7.3477 17.844 1.0508 12.594-13.645 24.141-13.645 24.141zm187.88-206.77-159.54 158.49c-2.0977-3.1484-4.1992-6.2969-7.3477-9.4453-3.1484-3.1484-6.2969-5.2461-9.4453-7.3477l159.54-158.49c4.1992-4.1992 11.547-4.1992 15.742.0 5.25 4.1992 5.25 11.547 1.0508 16.793z" fill="red"/></g></g></svg>';

            const cleanedFilename = 'party-and-celebration-icons-broom-green.svg';
            const cleanedIconSVG = '<svg fill="#000" width="800" height="800" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m236.72 159.99h325.96c42.23.0 77.324 34.5 77.324 76.73v325.96c0 42.23-35.094 77.324-77.324 77.324H236.72c-42.23.0-76.73-35.094-76.73-77.324V236.72c0-42.23 34.5-76.73 76.73-76.73zM342.6 461.56l191.53-192.12c4.1641-3.5703 10.113-3.5703 14.277.0l23.793 23.793c3.5703 4.1641 3.5703 10.113.0 14.277L349.15 529.97c-3.5703 4.1641-10.113 4.1641-13.68.0L227.81 422.31c-4.1641-3.5703-4.1641-10.113.0-13.68l23.793-23.793c3.5703-4.1641 10.113-4.1641 13.68.0l77.324 76.73zm220.08-287.3H236.72c-34.5.0-62.457 27.957-62.457 62.457v325.96c0 35.094 27.957 63.051 62.457 63.051h325.96c35.094.0 63.051-27.957 63.051-63.051v-325.96c0-34.5-27.957-62.457-63.051-62.457z"/></svg>';

            const noneFilename = 'memory-pixel-interface-icons-border-none.svg';
            const noneIconSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><g transform="translate(200, 200) translate(-225, -225) scale(20.454545454545453) translate(0, 0)" fill="#000"><path xmlns="http://www.w3.org/2000/svg" d="M2 10H4v2H2V10m16 0h2v2H18V10M10 2h2V4H10V2m0 16h2v2H10V18M6 18H8v2H6V18M2 14H4v2H2V14m0 4H4v2H2V18M2 2H4V4H2V2M2 6H4V8H2V6M6 2H8V4H6V2m8 0h2V4H14V2m4 0h2V4H18V2m0 4h2V8H18V6M14 18h2v2H14V18m4 0h2v2H18V18m0-4h2v2H18V14z" fill="#000000"/></g></svg>';


            stmt = db.prepare("INSERT INTO cleaning_states (name, color, icon_filename, icon_svg, cbr_id, priority, sticky) VALUES (?, ?, ?, ?, ?, ?, ?)");

            stmt.run("In Progress", "#ffcd39", cleaningInProgressIconFilename, cleaningInProgressIconSVG, "", "", "true");
            stmt.run("Cleaned", "#479f76", cleanedFilename, cleanedIconSVG, "", "", "false");
            //stmt.run("None",  "#00000000", "false", noneFilename, noneIconSVG, "true");




            stmt.finalize();
            console.log('Database initialized with seed data.');
        });
    }
    // just to refresh page every 10 minutes so that render doesn't go to sleep

    const lastUpdated = Date.now();


    app.get('/poll', (req, res) => {
        const clientLastUpdated = Number(req.query.since) || 0;

        // Prevent browser caching so every poll hits the server
        res.set('Cache-Control', 'no-store');


        // Only send the payload if the server data is newer
        if (lastUpdated > clientLastUpdated) {
            return res.json({
                updated: true,
                lastUpdated: lastUpdated,
            });
        }

        // Tell the client nothing has changed
        res.json({ updated: false });
    });


    //to test spinner
    // app.use((req, res, next) => {
    //   setTimeout(next, 1000);
    // });

    // API Routes

    // Occupancy dictionary

    // Get occupancy dictionary


    // For users

    // Get all users
    app.get('/api/users', (req, res) => {
        db.all("SELECT * FROM users", [], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    });

    // Create a new user
    app.post('/api/users', (req, res) => {
        const { name, initials, avatar_color } = req.body;

        if (!initials) {
            res.status(400).json({ error: "Initials are required" });
            return;
        }

        const sql = "INSERT INTO users (name, initials, avatar_color) VALUES (?, ?, ?) RETURNING *";
        db.get(sql, [name, initials, avatar_color], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.status(201).json(newEntry);
        });
    });
    // Delete a user
    app.delete('/api/users/update/:id', (req, res) => {
        const { id } = req.params;
        db.run('DELETE FROM users WHERE id = ?', id, function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(200).json({ message: 'Deleted successfully', changes: this.changes });
        });
    });

    // Update a user
    app.put('/api/users/update/:id', (req, res) => {
        const { id } = req.params;
        const { name, initials, avatar_color } = req.body;
        const sql = `UPDATE users SET name = ?, initials = ?, avatar_color = ? WHERE id = ? RETURNING *`;

        db.get(sql, [name, initials, avatar_color, id], function (err, newEntry) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json(newEntry);
        });
    });

    // For csvs

    // Get all csvs
    app.get('/api/csvs', (req, res) => {
        db.all("SELECT id, csv_name, csv_month, csv_date_generated, date_modified FROM csvs", [], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    });
    // Get one csv
    app.get('/api/csvs/:id', (req, res) => {
        const { id } = req.params;
        const sql = `SELECT csv_name, csv_month, csv_date_generated, date_modified, csv_data FROM csvs WHERE id = ?`;
        db.get(sql, [id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(row);
        });
    });

    // Get the month of one csv
    app.get('/api/csvs/month/:id', (req, res) => {
        const { id } = req.params;
        const sql = `SELECT csv_month FROM csvs WHERE id = ?`;
        db.get(sql, [id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(row);
        });
    });

    // Check if the csv for a certain month exists, return the id if found
    app.get('/api/csvs/check/:csvMonth', (req, res) => {
        const { csvMonth } = req.params;

        const sql = `SELECT id FROM csvs WHERE csv_month = ?`
        db.get(sql, [csvMonth], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (row) {
                // Entry found
                res.json({ exists: true, data: row });
            } else {
                // Entry not found
                res.json({ exists: false, data: null });
            }
        });
    });

    // 2. Upload csv
    app.post('/api/csvs', (req, res) => {
        const { csvName, csvMonth, csvDateGenerated, csvString } = req.body;

        if (!csvName && !csvMonth && !csvDateGenerated && !csvString) {
            res.status(400).json({ error: "missing data" });
            return;
        }
        const sql = "INSERT OR REPLACE INTO csvs (csv_name, csv_month, csv_date_generated, csv_data) VALUES (?, ?, ?, ?) RETURNING id, csv_name, csv_month, csv_date_generated, date_modified";
        db.get(sql, [csvName, csvMonth, csvDateGenerated, csvString], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.status(201).json(newEntry);
        });

    });

    // Delete a csv
    app.delete('/api/csvs/update/:id', (req, res) => {
        const { id } = req.params;


        db.run('DELETE FROM csvs WHERE id = ?', id, function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(200).json({ message: 'Deleted successfully', changes: this.changes });
        });
    });

    // For occupancy (upload)

    // delete occupancy for an entire month
    app.delete('/api/occupancy/batch/:csvMonth', (req, res) => {
        const { csvMonth } = req.params;
        const [month, year] = csvMonth.split('-');
        const dateStringArray = getDatesInMonth(parseInt(year), parseInt(month) - 1);

        for (const dateObj of dateStringArray) {
            const dateString = dateToDateString(dateObj);
            db.run('DELETE FROM occupancy WHERE date = ?', dateString, function (err) {
                if (err) return res.status(500).json({ error: err.message });
            });

        };
        res.status(200).json({ message: 'Deleted successfully', changes: this.changes });

    });

    // functions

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
    function getDatesInMonth(year, month) {
        // Passing 0 as the day returns the last day of the prior month, 
        // effectively giving us the total number of days for the target month.
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const dates = [];

        for (let day = 1; day <= daysInMonth; day++) {
            dates.push(new Date(year, month, day));
        }

        return dates;
    }

    // Fill in occupancy table with parsed csv
    app.post('/api/occupancy/batch', (req, res) => {
        try {
            //const dataObject = req.body; // e.g., { name: "Bob", age: 25, email: "bob@example.com" }
            const { roomOccupancyByDate } = req.body;


            // Extract columns and values for the first date

            // Destructure the first [key, value] pair from Object.entries()
            const [[firstDate, firstOccupancyByRoom]] = Object.entries(roomOccupancyByDate);

            const rooms = Object.keys(firstOccupancyByRoom);

            const roomsWithQuotes = rooms.map(item => `'${item}'`).join(', ');
            // Generate positional placeholders: "?, ?, ?"
            const placeholders = rooms.map(() => '?').join(', ');

            // Construct the SQL safely (Columns are dynamically injected, values are parameterized)
            const sql = `INSERT OR REPLACE INTO occupancy (date, ${roomsWithQuotes}) VALUES (?, ${placeholders})`;
            const stmt = db.prepare(sql);

            let hasError = false;

            Object.entries(roomOccupancyByDate).forEach(([date, occupancyByRoom]) => {

                // Prepare and execute with the array of values 
                let occupancyValues = Object.values(occupancyByRoom);

                const occupancyValuesParsed = occupancyValues.map(item => JSON.stringify(item));

                stmt.run([date, ...occupancyValuesParsed], (err) => {
                    if (err) {
                        hasError = true;
                        console.error('Row insertion error:', err.message);
                    }
                });

            });
            stmt.finalize();
            if (hasError) {
                res.status(404).json({ error: 'Row insertion error' });
            }
            res.status(201).json({ message: 'occupancy data successfully imported!' });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });


    //Occupancy

    // Get occupancy states
    app.get(`/api/occupancy-states`, (req, res) => {
        db.all(`SELECT * FROM occupancy_states`, [], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    });


    // Post occupancy state
    app.post(`/api/occupancy-states`, (req, res) => {

        const { name, color, icon_filename, icon_svg, cbr_id, priority, sticky } = req.body;
        const sql = `INSERT INTO occupancy_states (name, color, icon_filename, icon_svg, cbr_id, priority, sticky) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *`;
        db.get(sql, [name, color, icon_filename, icon_svg, cbr_id, priority, sticky], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.status(201).json(newEntry);
        });
    });

    // Update occupancy state
    app.put(`/api/occupancy-states/update/:id`, (req, res) => {
        const { id } = req.params;
        const { name, color, icon_filename, icon_svg, cbr_id, priority, sticky } = req.body;
        const sql = `UPDATE occupancy_states SET  name = ?, color = ?, icon_filename=?, icon_svg = ?, cbr_id=?, priority=?, sticky = ? WHERE id = ? RETURNING *`;

        db.get(sql, [name, color, icon_filename, icon_svg, cbr_id, priority, sticky, id], function (err, newEntry) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(newEntry);
        });
    });

    // Delete occupancy state
    app.delete(`/api/occupancy-states/update/:id`, (req, res) => {
        const { id } = req.params;
        db.run(`DELETE FROM occupancy_states WHERE id = ?`, id, function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(200).json({ message: `Deleted successfully`, changes: this.changes });
        });
    });

    // For actual data

    // Get occupancy data by date string
    app.get(`/api/occupancy/:dateString`, (req, res) => {
        const { dateString } = req.params;
        db.get(`SELECT * FROM occupancy WHERE date = ?`, [dateString], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (row) {
                // Entry found
                res.json({ exists: true, data: row });
            } else {
                // Entry not found
                res.json({ exists: false, data: null });
            }
        });
    });


    //Cleaning

    // Get cleaning states
    app.get(`/api/cleaning-states`, (req, res) => {
        db.all(`SELECT * FROM cleaning_states`, [], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json(rows);
        });
    });


    // Post cleaning state
    app.post(`/api/cleaning-states`, (req, res) => {

        const { name, color, icon_filename, icon_svg, cbr_id, priority, sticky } = req.body;
        const sql = `INSERT INTO cleaning_states (name, color, icon_filename, icon_svg, cbr_id, priority, sticky VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *`;
        db.get(sql, [name, color, icon_filename, icon_svg, cbr_id, priority, sticky], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.status(201).json(newEntry);
        });
    });

    // Update cleaning state
    app.put(`/api/cleaning-states/update/:id`, (req, res) => {
        const { id } = req.params;
        const { name, color, icon_filename, icon_svg, cbr_id, priority, sticky } = req.body;
        const sql = `UPDATE cleaning_states SET  name = ?, color = ?, icon_filename=?, icon_svg = ?, cbr_id=?, priority=?, sticky = ? WHERE id = ? RETURNING *`;

        db.get(sql, [name, color, icon_filename, icon_svg, cbr_id, priority, sticky, id], function (err, newEntry) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(newEntry);
        });
    });

    // Delete cleaning state
    app.delete(`/api/cleaning-states/update/:id`, (req, res) => {
        const { id } = req.params;
        db.run(`DELETE FROM cleaning_states WHERE id = ?`, id, function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(200).json({ message: `Deleted successfully`, changes: this.changes });
        });
    });

    // For actual data

    // Get cleaning data by date string
    app.get(`/api/cleaning/:dateString`, (req, res) => {
        const { dateString } = req.params;
        db.get(`SELECT * FROM cleaning WHERE date = ?`, [dateString], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (row) {
                // Entry found
                res.json({ exists: true, data: row });
            } else {
                // Entry not found
                res.json({ exists: false, data: null });
            }
        });
    });

    //For cleaning updates

    app.post(`/api/cleaning/upsert`, (req, res) => {

        const { dateString, roomIdArray, stateNameUserTimestamp } = req.body;

        let stateNameUserTimestamps = [];

        if (stateNameUserTimestamp === undefined) {
            stateNameUserTimestamps = Array(roomIdArray.length).fill(null);
        } else {
            stateNameUserTimestamps = Array(roomIdArray.length).fill(JSON.stringify(stateNameUserTimestamp || []));
        }
        const rooms = roomIdArray.map(item => `${item}`).join(', ');
        const placeholders = roomIdArray.map(item => `?`).join(', ');
        const excludedString = roomIdArray.map(item => `${item} = excluded.${item}`).join(', ');
        const sql = `INSERT into cleaning (date, ${rooms}) VALUES (?, ${placeholders}) ON CONFLICT (date) DO UPDATE SET ${excludedString} RETURNING ${rooms}`;
        db.get(sql, [dateString, ...stateNameUserTimestamps], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            } if (this.changes === 0) {
                return res.status(404).json({ message: "date not found" });
            }
            res.status(201).json(newEntry);
        });

    });

    //For occupancy updates

    app.post(`/api/occupancy/upsert`, (req, res) => {

        const { dateString, roomIdArray, stateNameUserTimestamp } = req.body;

        let stateNameUserTimestamps = [];

        if (stateNameUserTimestamp === undefined) {
            stateNameUserTimestamps = Array(roomIdArray.length).fill(null);
        } else {
            stateNameUserTimestamps = Array(roomIdArray.length).fill(JSON.stringify(stateNameUserTimestamp || []));
        }
        const rooms = roomIdArray.map(item => `${item}`).join(', ');
        const placeholders = roomIdArray.map(item => `?`).join(', ');
        const excludedString = roomIdArray.map(item => `${item} = excluded.${item}`).join(', ');
        const sql = `INSERT into occupancy (date, ${rooms}) VALUES (?, ${placeholders}) ON CONFLICT (date) DO UPDATE SET ${excludedString} RETURNING ${rooms}`;
        db.get(sql, [dateString, ...stateNameUserTimestamps], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            } if (this.changes === 0) {
                return res.status(404).json({ message: "date not found" });
            }
            res.status(201).json(newEntry);
        });

    });

    // Get assigned user data by date string
    app.get(`/api/assigned-users/:dateString`, (req, res) => {
        const { dateString } = req.params;
        db.get(`SELECT * FROM assigned_users WHERE date = ?`, [dateString], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (row) {
                // Entry found
                res.json({ exists: true, data: row });
            } else {
                // Entry not found
                res.json({ exists: false, data: null });
            }
        });
    });

    //For assigned user updates

    app.post(`/api/assigned-users/upsert`, (req, res) => {

        const { dateString, roomIdArray, userInitials } = req.body;

        let userInitialsMany = [];

        if (userInitials === undefined) {
            userInitialsMany = Array(roomIdArray.length).fill(null);
        } else {
            userInitialsMany = Array(roomIdArray.length).fill(userInitials);
        }
        const rooms = roomIdArray.map(item => `${item}`).join(', ');
        const placeholders = roomIdArray.map(item => `?`).join(', ');
        const excludedString = roomIdArray.map(item => `${item} = excluded.${item}`).join(', ');
        const sql = `INSERT into assigned_users (date, ${rooms}) VALUES (?, ${placeholders}) ON CONFLICT (date) DO UPDATE SET ${excludedString} RETURNING ${rooms}`;
        db.get(sql, [dateString, ...userInitialsMany], function (err, newEntry) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            } if (this.changes === 0) {
                return res.status(404).json({ message: "date not found" });
            }
            res.status(201).json(newEntry);
        });

    });


    app.use(express.static(path.join(__dirname, 'public')));

    // Start the server
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
