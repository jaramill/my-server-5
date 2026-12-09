


function renderButtonMenu() {

  let buttonMenuHtml = `
      <!--<button class="btn btn-sm custom-menu-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#leftSheet"
        aria-controls="leftSheet">-->
      <button class="btn btn-sm custom-menu-btn" type="button" data-bs-toggle="collapse" data-bs-target="#legend-contents"
        aria-controls="legend-contents">

        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 400 400">
          <defs xmlns="http://www.w3.org/2000/svg" />
          <g transform="translate(200, 200) translate(-225, -225) scale(25) translate(0, 0)">
            <title xmlns="http://www.w3.org/2000/svg">icon/18/icon-legend</title>
            <desc xmlns="http://www.w3.org/2000/svg">Created with Sketch.</desc>
            <g xmlns="http://www.w3.org/2000/svg" id="out" stroke="none" stroke-width="1" fill="none"
              fill-rule="evenodd">
              <path
                d="M2.93912168 7.71519441c-.60986774.0-1.10217063.49230288-1.10217063 1.10217063.0.60986774.49230289 1.10217064 1.10217063 1.10217064.60986775.0 1.10217063-.492302899999999 1.10217063-1.10217064.0-.609867750000001-.49230288-1.10217063-1.10217063-1.10217063zm0-4.40868251c-.60986774.0-1.10217063.49230288-1.10217063 1.10217062.0.60986775.49230289 1.10217063 1.10217063 1.10217063.60986775.0 1.10217063-.49230288 1.10217063-1.10217063.0-.60986774-.49230288-1.10217062-1.10217063-1.10217062zm0 8.9422777c-.54373751.0-.97725796.4408683-.97725796.9772579C1.96186372 13.7624372 2.40273197 14.2033055 2.93912168 14.2033055S3.91637964 13.7624372 3.91637964 13.2260475c0-.5363896-.43352045-.9772579-.97725796-.9772579zM5.14346294 13.960828H15.4303888V12.4912672H5.14346294V13.960828zm0-4.40868254H15.4303888V8.08258462H5.14346294V9.55214546zm0-5.87824336V5.14346294H15.4303888V3.6739021H5.14346294z"
                id="path" fill="#000000" />
            </g>
          </g>
        </svg>
        Legend
      </button>

      <div class="vr my-1"></div>

      <button class="btn btn-sm custom-menu-btn" type="button" data-bs-toggle="collapse"
        data-bs-target="#occupancy-counts" aria-expanded="false" aria-controls="collapsePanel">

        <img src="images/tally.png" alt="" width="20" height="20">
        Counts
      </button>
      <div class="vr my-1"></div>
      <button id="todayBtn" class="btn btn-sm btn-primary">

        Today
      </button><!-- Left Arrow Button -->
      <button id="prevBtn" class="btn btn-sm btn-primary">◀</button>
      <!-- Date Display Element -->
      <div class="date-wrapper">
        <span id="date-display"></span>

        <button type="button" id="calendar-btn" aria-label="Choose date">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-calendar"
            viewBox="0 0 16 16">
            <path
              d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z" />
          </svg>
        </button>

        <input type="date" id="hidden-date" value="2026-11-25" />
      </div>
      <!-- Right Arrow Button -->
      <button id="nextBtn" class="btn btn-sm btn-primary">▶</button>

      <div class="vr my-1"></div>

      <div class="dropdown">
        <button class="btn btn-sm border-0 dropdown-toggle custom-menu-btn" type="button" data-bs-toggle="dropdown"
          aria-expanded="false">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 400 400">
            <g transform="translate(200, 200) translate(-200, -200) scale(16.666666666666668) translate(0, 0)"
              fill="#000">
              <path xmlns="http://www.w3.org/2000/svg" id="svg-el-30"
                d="M21 20a2 2 0 01-2 2H5a2 2 0 01-2-2 8 8 0 011.79-5 2 2 0 012.67-.39 8.07 8.07.0 009.07.0 2 2 0 012.68.39A8 8 0 0121 20zm-9-6A6 6 0 106 8a6 6 0 006 6z"
                style="fill: #000000;" fill="#000000" />
            </g>
          </svg>
          Assign User
        </button>
        <ul class="dropdown-menu" id="assign-user-dropdown">${MyApp.assignUserDropdownHtml}

        </ul>
      </div>
      <div class="vr my-1"></div>
      <div class="dropdown">
        <button class="btn btn-sm border-0 dropdown-toggle custom-menu-btn" type="button" data-bs-toggle="dropdown"
          aria-expanded="false">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 400 400">
            <defs xmlns="http://www.w3.org/2000/svg">
              <clipPath id="clip0">
                <rect width="154" height="155" fill="#fff" transform="translate(0.777344)" />
              </clipPath>
            </defs>
            <g transform="translate(200, 200) translate(-175, -175) scale(2.2580645161290325) translate(0, 0)"
              fill="none">
              <g xmlns="http://www.w3.org/2000/svg" clip-path="url(#clip0)" fill="#000000">
                <path
                  d="M1.77 75.9403C1.77 61.4508 1.80893 46.959 1.74525 32.4724c-.01755-4.1179-.37554-8.2333-.50225-12.3519C.910304 9.24447 8.36408 1.26206 19.9368 1.03412 44.0589.558703 68.1786-.478187 92.3151.345657 94.8694.432926 97.4341.253818 99.9865.366486 101.533.427783 103.067.680246 104.553 1.11808 105.203 1.30689 105.776 1.70079 106.187 2.2414 106.597 2.78201 106.822 3.44053 106.83 4.11966 106.926 5.59347 106.397 6.90065 105.076 7.45162 103.445 8.1232 101.737 8.58846 99.9923 8.83685 98.4413 8.98416 96.8811 8.98716 95.3301 8.8459 75.2081 7.98103 55.0768 8.08262 34.9489 8.44668c-5.4348.12608-10.8583.55832-16.2447 1.2947C15.3331 10.1849 12.2485 11.7089 10.9424 15.2693 10.3554 16.7013 10.0373 18.2295 10.004 19.7772 10.1574 25.6738 10.5162 31.5652 10.8053 37.4584 10.9035 39.4617 11.097 41.463 11.1191 43.4663 11.3232 61.7445 11.5974 80.0231 11.6474 98.3027 11.6786 109.67 11.3003 121.037 11.2367 132.405 11.3128 135.406 11.5515 138.401 11.9515 141.377 12.1594 143.388 13.2745 144.618 15.3713 144.829 16.0341 144.894 16.6897 145.122 17.3486 145.122 23.5671 145.127 29.7875 145.199 36.0034 145.057 43.8951 144.876 51.7816 144.32 59.6732 144.265 78.9138 144.135 98.156 144.151 117.397 144.205 122.843 144.221 128.287 144.583 133.733 144.76 135.745 144.894 137.744 144.344 139.404 143.197 141.065 142.05 142.29 140.375 142.882 138.443 143.121 137.714 143.24 136.95 143.234 136.183 143.16 130.285 142.665 124.367 143.003 118.496 144.176 98.1158 144.168 77.7228 144.161 57.3257 144.161 55.2085 144.191 53.0886 144.314 50.9759 144.369 49.7514 144.563 48.5372 144.894 47.357 145.067 46.7019 145.439 46.1173 145.96 45.6846 146.48 45.2518 147.122 44.9925 147.796 44.9427 149.361 44.7603 150.803 45.1616 151.472 46.636 152.143 48.0317 152.567 49.5337 152.727 51.075 153.218 57.8514 153.559 64.6395 153.936 71.4245 155.117 92.7207 153.911 113.988 153.286 135.263 153.175 137.486 152.762 139.684 152.059 141.796 151.42 144 150.273 146.024 148.712 147.703 147.151 149.383 145.218 150.672 143.069 151.467 138.918 153.083 134.498 153.893 130.045 153.853 115.701 153.816 101.356 153.862 87.0121 153.844 81.563 153.838 76.1119 153.619 70.666 153.714 57.772 153.944 44.8809 154.334 31.9877 154.6 26.7634 154.707 21.53 154.828 16.3116 154.643 8.01703 154.349 2.75501 148.868 2.64585 140.454c-.28006-21.504-.46529-43.0084-.68882-64.5124L1.77 75.9403z"
                  fill="#000000" id="svg-el-10" />
                <path
                  d="M61.8573 92.567C61.969 91.5947 62.1693 90.6341 62.4557 89.6982 64.1094 85.099 65.7699 80.4985 67.6218 75.9775 68.3385 74.3441 69.3008 72.8299 70.475 71.4883c18.9264-22.4989 38.16-44.7219 59.05-65.44181C130.377 5.16797 131.286 4.34584 132.245 3.58533 134.961 1.51498 137.789 1.44934 140.509 3.53207 142.165 4.84379 143.736 6.26011 145.213 7.77241 147.819 10.3573 150.337 13.0293 152.912 15.6441 155.207 17.9737 154.66 20.907 152.892 22.8478 151.469 24.4108 149.942 25.8761 148.437 27.361c-17.511 17.2825-35.195 34.395-52.4383 51.9425C91.0902 84.4107 85.4565 88.7637 79.2803 92.2219 76.264 93.8806 73.1619 95.3831 70.0799 96.9194 69.2865 97.3239 68.4529 97.6436 67.5938 97.8748 63.867 98.8367 61.7364 97.1246 61.8573 92.567zM85.7476 79.3146 131.152 32.2134 124.271 21.8865C108.69 38.6968 93.3573 55.2375 77.7968 72.0263 80.5864 74.5851 83.2498 77.0273 85.745 79.3146H85.7476zM129.899 16.6959 138.171 25.0582 144.561 19.3706C141.804 16.1319 139.264 13.1479 136.617 10.0381L129.899 16.6959zM73.7909 78.6704C72.9546 80.6164 72.3314 82.0668 71.7174 83.4969L74.2353 86.3143l3.8416-2.2436-4.286-5.4003z"
                  fill="#000000" id="svg-el-11" />
              </g>
            </g>
          </svg>
          Notes
        </button>
        <ul class="dropdown-menu">
          <li><a class="dropdown-item" href="#">Add note for today</a></li>
          <li><a class="dropdown-item" href="#">Add permanent note</a></li>

        </ul>
      </div>
      <div class="vr my-1"></div>
      <div class="dropdown">
        <button class="btn btn-sm border-0 dropdown-toggle custom-menu-btn" type="button" data-bs-toggle="dropdown"
          aria-expanded="false">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 400 400">
            <g transform="translate(200, 200) translate(-200, -200) scale(0.78125) translate(-144, -144)" fill="#000">
              <g xmlns="http://www.w3.org/2000/svg" fill="#000000">
                <path
                  d="m226.81 599.06v-20.172-48.758-58.746-50.973c0-8.2148.14844-16.434.0-24.699v-.34375c0-10.281-9.0547-20.172-19.68-19.68-10.676.49219-19.68 8.6602-19.68 19.68v20.172 48.758 58.746 50.973c0 8.2148-.14844 16.434.0 24.699v.34375c0 10.281 9.0547 20.172 19.68 19.68 10.676-.49219 19.68-8.6602 19.68-19.68z"
                  fill="#000000" id="svg-el-0" />
                <path
                  d="m612.54 599.16v-52.793-17.074c0-10.629-9.0039-19.68-19.68-19.68h-12.102-32.227-46.25-54.023-56.188-52.055-41.723-25.73-12.793-48.855-3.7383c-10.281.0-20.172 9.0547-19.68 19.68.49219 10.676 8.6602 19.68 19.68 19.68h41.18 21.105 20.859 38.375 50.137 55.742 55.055 48.758 36.211c5.8555.0 11.711.050782 17.562.0h.73828c-6.543-6.543-13.137-13.137-19.68-19.68v58.547 11.316c0 10.281 9.0547 20.172 19.68 19.68 10.637-.4375 19.641-8.6055 19.641-19.676z"
                  fill="#000000" id="svg-el-1" />
                <path
                  d="m285.02 455.25c0 .93359-.050781 1.8203-.14844 2.707.24609-1.7227.49219-3.4922.6875-5.2148-.29688 1.9688-.78906 3.8359-1.5234 5.707.64062-1.5742 1.3281-3.1484 1.9688-4.7227-.78906 1.7695-1.7695 3.4453-2.9531 4.9688 1.0312-1.3281 2.0664-2.6562 3.1016-3.9844-1.082 1.3281-2.2617 2.5078-3.5898 3.5898 1.3281-1.0312 2.6562-2.0664 3.9844-3.1016-1.5234 1.1797-3.1992 2.1641-4.9688 2.9531 1.5742-.64062 3.1484-1.3281 4.7227-1.9688-1.8711.73828-3.7383 1.2305-5.707 1.5234 1.7227-.24609 3.4922-.49219 5.2148-.6875-1.8203.19531-3.5898.19531-5.4102.0 1.7227.24609 3.4922.49219 5.2148.6875-1.9688-.29688-3.8359-.78906-5.707-1.5234 1.5742.64062 3.1484 1.3281 4.7227 1.9688-1.7695-.78906-3.4453-1.7695-4.9688-2.9531 1.3281 1.0312 2.6562 2.0664 3.9844 3.1016-1.3281-1.082-2.5078-2.2617-3.5898-3.5898 1.0312 1.3281 2.0664 2.6562 3.1016 3.9844-1.1797-1.5234-2.1641-3.1992-2.9531-4.9688.64062 1.5742 1.3281 3.1484 1.9688 4.7227-.73828-1.8711-1.2305-3.7383-1.5234-5.707.24609 1.7227.49219 3.4922.6875 5.2148-.19531-1.8203-.19531-3.5898.0-5.4102-.24609 1.7227-.49219 3.4922-.6875 5.2148.29687-1.9688.78906-3.8359 1.5234-5.707-.64062 1.5742-1.3281 3.1484-1.9688 4.7227.78906-1.7695 1.7695-3.4453 2.9531-4.9688-1.0312 1.3281-2.0664 2.6562-3.1016 3.9844 1.082-1.3281 2.2617-2.5078 3.5898-3.5898-1.3281 1.0312-2.6562 2.0664-3.9844 3.1016 1.5234-1.1797 3.1992-2.1641 4.9688-2.9531-1.5742.64063-3.1484 1.3281-4.7227 1.9688 1.8711-.73828 3.7383-1.2305 5.707-1.5234-1.7227.24609-3.4922.49219-5.2148.6875 1.8203-.19531 3.5898-.19531 5.4102.0-1.7227-.24609-3.4922-.49219-5.2148-.6875 1.9688.29688 3.8359.78906 5.707 1.5234-1.5742-.64062-3.1484-1.3281-4.7227-1.9688 1.7695.78906 3.4453 1.7695 4.9688 2.9531-1.3281-1.0312-2.6562-2.0664-3.9844-3.1016 1.3281 1.082 2.5078 2.2617 3.5898 3.5898-1.0312-1.3281-2.0664-2.6562-3.1016-3.9844 1.1797 1.5234 2.1641 3.1992 2.9531 4.9688-.64062-1.5742-1.3281-3.1484-1.9688-4.7227.73828 1.8711 1.2305 3.7383 1.5234 5.707-.24609-1.7227-.49219-3.4922-.6875-5.2148.046875.93359.14844 1.8164.14844 2.7031.097657 5.1172 2.1641 10.281 5.7578 13.922 3.3945 3.3945 9.0039 6.0039 13.922 5.7578 10.527-.49219 19.828-8.6602 19.68-19.68-.29688-18.055-11.66-33.309-28.586-39.262-14.957-5.2656-33.555-.29688-43.641 11.957-6.1484 7.4297-9.543 15.645-10.281 25.238-.64062 7.8242 1.6719 16.582 5.7578 23.273 3.8867 6.3945 9.6914 12.203 16.48 15.449 9.1016 4.3789 18.254 5.4609 28.191 3.5898 7.8711-1.4766 16.039-6.3945 21.254-12.449 6.8398-7.9219 10.629-17.27 10.824-27.797.14844-10.281-9.1523-20.172-19.68-19.68-10.824.49219-19.535 8.6602-19.68 19.68z"
                  fill="#000000" id="svg-el-2" />
                <path
                  d="m573.18 493.18v36.164l19.68-19.68h-23.172-55.941-67.453-58.5c-9.3984.0-18.844-.19531-28.289.0h-.39453c6.543 6.543 13.137 13.137 19.68 19.68v-69.078c0-3.6914-.24609-7.5273.14844-11.168-.24609 1.7227-.49219 3.4922-.6875 5.2148.24609-1.5742.64062-3.0508 1.2305-4.5273-.64062 1.5742-1.3281 3.1484-1.9688 4.7227.64062-1.4258 1.3789-2.707 2.3125-3.9375-1.0312 1.3281-2.0664 2.6562-3.1016 3.9844.98438-1.1797 2.0156-2.2617 3.2461-3.1992-1.3281 1.0312-2.6562 2.0664-3.9844 3.1016 1.2773-.93359 2.5586-1.6719 3.9844-2.2617-1.5742.64062-3.1484 1.3281-4.7227 1.9688 1.4766-.58984 2.9531-.93359 4.5273-1.1797-1.7227.24609-3.4922.49219-5.2148.6875 5.5586-.44141 11.316-.050781 16.875-.050781h39.312 86.051c8.168.0 16.629-.54297 24.797.58984-1.7227-.24609-3.4922-.49219-5.2148-.6875 5.0664.73828 9.9883 2.0664 14.711 4.0352-1.5742-.64062-3.1484-1.3281-4.7227-1.9688 4.8203 2.0664 9.2969 4.6758 13.48 7.8711-1.3281-1.0312-2.6562-2.0664-3.9844-3.1016 3.9375 3.1016 7.4297 6.5938 10.527 10.48-1.0312-1.3281-2.0664-2.6562-3.1016-3.9844 3.1992 4.1328 5.8555 8.6094 7.9219 13.43-.64062-1.5742-1.3281-3.1484-1.9688-4.7227 1.9688 4.7227 3.2969 9.6445 4.0352 14.711-.24609-1.7227-.49219-3.4922-.6875-5.2148.39062 2.6094.58984 5.3672.58984 8.1211.050781 5.0664 2.1641 10.332 5.7578 13.922 3.3945 3.3945 9.0039 6.0039 13.922 5.7578 10.629-.49219 19.73-8.6602 19.68-19.68-.097657-13.137-3.3945-25.93-9.543-37.539-5.9531-11.219-14.809-20.27-25.043-27.602-13.43-9.6445-30.062-13.824-46.395-13.824h-61.797-78.523c-5.2656.0-10.578-.097656-15.891.0-15.941.34375-30.699 12.152-34.586 27.602-1.2773 5.0195-1.2305 9.8398-1.2305 14.859v70.75 1.8711c0 10.629 9.0039 19.68 19.68 19.68h23.172 55.941 67.453 58.5c9.3984.0 18.844.14844 28.289.0h.39453c10.629.0 19.68-9.0039 19.68-19.68v-36.164c0-10.281-9.0547-20.172-19.68-19.68-10.777.48828-19.781 8.6562-19.781 19.727z"
                  fill="#000000" id="svg-el-3" />
                <path
                  d="m376.53 414.17h-1.2773c-2.707-.097657-5.2148.44141-7.5781 1.6719-2.4609.78906-4.5742 2.1641-6.3477 4.082-1.918 1.7695-3.2969 3.8867-4.082 6.3477-1.2305 2.3633-1.8203 4.8711-1.6719 7.5781.24609 1.7227.49219 3.4922.6875 5.2148.93359 3.3438 2.6094 6.25 5.0664 8.707 1.3281 1.0312 2.6562 2.0664 3.9844 3.1016 3.0508 1.7695 6.3945 2.6562 9.9375 2.707h1.2773c2.707.097656 5.2148-.44141 7.5781-1.6719 2.4609-.78906 4.5742-2.1641 6.3477-4.082 1.918-1.7695 3.2969-3.8867 4.082-6.3477 1.2305-2.3633 1.8203-4.8711 1.6719-7.5781-.24609-1.7227-.49219-3.4922-.6875-5.2148-.93359-3.3438-2.6094-6.25-5.0664-8.707-1.3281-1.0312-2.6562-2.0664-3.9844-3.1016-3.0508-1.7734-6.3477-2.6562-9.9375-2.707h-1.2773c-2.707-.097657-5.2148.44141-7.5781 1.6719-2.4609.78906-4.5742 2.1641-6.3477 4.082-1.918 1.7695-3.2969 3.8867-4.082 6.3477-1.2305 2.3633-1.8203 4.8711-1.6719 7.5781.24609 1.7227.49219 3.4922.6875 5.2148.93359 3.3438 2.6094 6.25 5.0664 8.707 1.3281 1.0312 2.6562 2.0664 3.9844 3.1016 3.0508 1.7695 6.3945 2.6562 9.9375 2.707h1.2773c2.707.097656 5.2148-.44141 7.5781-1.6719 2.4609-.78906 4.5742-2.1641 6.3477-4.082 1.918-1.7695 3.2969-3.8867 4.082-6.3477 1.2305-2.3633 1.8203-4.8711 1.6719-7.5781-.24609-1.7227-.49219-3.4922-.6875-5.2148-.93359-3.3438-2.6094-6.25-5.0664-8.707-1.3281-1.0312-2.6562-2.0664-3.9844-3.1016-3.0508-1.7734-6.3477-2.6562-9.9375-2.707z"
                  fill="#000000" id="svg-el-4" />
                <path
                  d="m208.21 337.71c6.6914-3.9844 13.43-7.9688 20.121-11.957 16.039-9.543 32.078-19.039 48.117-28.586 19.387-11.512 38.77-23.027 58.156-34.586 16.828-9.9883 33.652-20.023 50.48-30.012 8.168-4.8711 16.434-9.543 24.5-14.562.097656-.050781.24609-.14844.34375-.19531h-19.875c6.6914 3.9844 13.43 7.9688 20.121 11.957 16.039 9.543 32.078 19.039 48.117 28.586 19.387 11.512 38.77 23.027 58.156 34.586 16.828 9.9883 33.652 20.023 50.48 30.012 8.168 4.8711 16.285 9.8398 24.5 14.562.097656.050781.24609.14844.34375.19531 8.8555 5.2656 21.992 2.3125 26.914-7.0859 5.0195-9.4961 2.4102-21.305-7.0859-26.914-6.6914-3.9844-13.43-7.9688-20.121-11.957-16.039-9.543-32.078-19.039-48.117-28.586-19.387-11.512-38.77-23.027-58.156-34.586-16.828-9.9883-33.652-20.023-50.48-30.012-8.168-4.8711-16.285-9.8398-24.5-14.562-.097657-.050781-.24609-.14844-.34375-.19531-6.0039-3.5898-13.875-3.5898-19.875.0-6.6914 3.9844-13.43 7.9688-20.121 11.957-16.039 9.543-32.078 19.039-48.117 28.586-19.387 11.512-38.77 23.027-58.156 34.586-16.828 9.9883-33.652 20.023-50.48 30.012-8.168 4.8711-16.434 9.5938-24.5 14.562-.097657.050781-.24609.14844-.34375.19531-4.2812 2.5586-7.7227 6.9375-9.0547 11.758-1.2773 4.7227-.6875 10.973 1.9688 15.152 5.8047 8.9102 17.512 12.699 27.008 7.0898z"
                  fill="#000000" id="svg-el-5" />
              </g>
            </g>
          </svg>
          Change Occupancy
        </button>
        <ul class="dropdown-menu" id="occupancy-dropdown">${MyApp.occupancyDropdownHtml}

        </ul>
      </div>
      <div class="vr my-1"></div>
      <div class="dropdown">
        <button class="btn btn-sm border-0 dropdown-toggle custom-menu-btn" type="button" data-bs-toggle="dropdown"
          aria-expanded="false">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 400 400">
            <defs xmlns="http://www.w3.org/2000/svg">
              <clipPath id="broom">
                <path d="m148.09 148.09H651.9V651.9H148.09z" />
              </clipPath>
            </defs>
            <g transform="translate(200, 200) translate(-200, -200) scale(0.78125) translate(-144, -144)">
              <g xmlns="http://www.w3.org/2000/svg" clip-path="url(#broom)">
                <path
                  d="m642.46 157.54c-12.594-12.594-33.586-12.594-46.184.0l-167.94 167.94c-12.594.0-24.141 5.2461-32.539 13.645l-7.3477 7.3477c-36.734-19.941-67.176-4.1992-78.719 6.2969-46.184 39.887-103.91 88.168-153.24 101.81-3.1484 1.0508-5.2461 3.1484-7.3477 6.2969-1.0508 3.1484-1.0508 6.2969.0 9.4453 20.992 38.836 47.23 72.422 76.621 102.86 30.438 30.438 64.027 55.629 102.86 77.672 2.0977 1.0508 12.594 5.2461 15.742-8.3984 2.0977-46.184 47.23-99.711 96.562-150.09 20.992-20.992 24.141-53.531 10.496-78.719l8.3984-8.3984c8.3984-8.3984 13.645-19.941 13.645-32.539l167.94-167.94c13.648-13.637 13.648-34.629 1.0547-47.227zM427.29 476.62c-47.23 48.281-91.316 98.664-100.76 146.95-10.496-6.2969-20.992-13.645-31.488-20.992 7.3477-15.742 19.941-35.688 40.934-59.828 4.1992-4.1992 3.1484-11.547-1.0508-14.695-4.1992-4.1992-11.547-3.1484-14.695 1.0508-19.941 24.141-33.586 43.035-41.984 59.828-10.496-8.3984-19.941-16.793-28.34-25.191l64.027-64.027c4.1992-4.1992 4.1992-10.496.0-14.695-4.1992-4.1992-10.496-4.1992-14.695.0l-64.027 64.027c-9.4453-9.4453-17.844-18.895-26.238-29.391 24.141-14.695 52.48-36.734 90.266-70.324 4.1992-4.1992 5.2461-10.496 1.0508-14.695-4.1992-4.1992-10.496-5.2461-14.695-1.0508-36.734 32.539-66.125 55.629-88.168 69.273-7.3477-10.496-14.695-22.043-22.043-33.586 49.332-17.844 101.81-60.879 147.99-101.81 8.3984-7.3477 18.895-11.547 30.438-11.547 10.496.0 19.941 3.1484 28.34 10.496l49.332 49.332c12.602 18.898 11.551 45.137-4.1914 60.883zm12.594-80.82-35.688-35.688 6.2969-6.2969c9.4453-9.4453 26.238-9.4453 35.688.0 5.2461 5.2461 7.3477 11.547 7.3477 17.844 1.0508 12.594-13.645 24.141-13.645 24.141zm187.88-206.77-159.54 158.49c-2.0977-3.1484-4.1992-6.2969-7.3477-9.4453-3.1484-3.1484-6.2969-5.2461-9.4453-7.3477l159.54-158.49c4.1992-4.1992 11.547-4.1992 15.742.0 5.25 4.1992 5.25 11.547 1.0508 16.793z"
                  fill="#000000" id="svg-el-20  " />
              </g>
            </g>
          </svg>
          Change Cleaning

        </button>
        <ul class="dropdown-menu" id="occupancy-dropdown">${MyApp.cleaningDropdownHtml} 

        </ul>
      </div>
      <div class="vr my-1"></div>

      <div class="form-check form-switch">
        <input class="form-check-input border border-dark" type="checkbox" role="switch" id="select-multiple">
        <label class="form-check-label" for="select-multiple">Bulk Select</label>
      </div>
    `;

  document.getElementById('button-menu').innerHTML = buttonMenuHtml;
}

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
      if (parsed[`loggedUserInitials`]){cleaningUserInitials = parsed[`loggedUserInitials`]};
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
                    <span data-field="room-id">${cell}
                    </span>
                   
                </td>
                <td data-label="Building: ">
                    <span data-field="building">${buildingCode}
                    </span>
                </td>
                
                <td data-label="Occupancy: ">
                  <div class="d-flex align-items-center">
                    <span class="d-none" data-field="occupancy-priority" id="${roomId}-occupancy-priority">${occupancyPriority}
                    </span>
                    <span data-field="occupancy" class="custom-badge occupancy-badge-${occupancyStateNameDash}" id="${roomId}-occupancy-badge">
                        <span class="occupancy-icon-${occupancyStateNameDash} ms-1 sixteen-by-sixteen-icon"></span>
                        <span class="occupancy-badge-text">
                        ${occupancyStateName}
                        </span>
                    </span>
                    </div>
                </td>
                <td data-label="Flags: ">
                    <span data-field="flags" id="${roomId}-flags">
                    </span>
                </td>
                <td data-label="Cleaning: ">
                    <div class="d-flex align-items-center">
                        <span data-field="cleaning" class="custom-badge cleaning-badge-${cleaningStateNameDash}" id="${roomId}-cleaning-badge">
                            <span class="cleaning-icon-${cleaningStateNameDash} sixteen-by-sixteen-icon"></span>
                            <span class="cleaning-badge-text">
                            ${cleaningStateName}
                            </span>
                        </span>
                        <span id="${roomId}-cleaning-user-list-mode" class=" ms-1 d-inline-flex rounded-circle align-items-center justify-content-center fw-bold small twenty-by-twenty-icon user-background-${cleaningUserInitialsDash}">
                            ${cleaningUserInitials}
                        </span>
                    </div>
                </td>
                <td data-label="Assigned to: "class="text-end text-nowrap pe-2">
                     <span id="${roomId}-assigned-user-list-mode" class="fw-bold user-background-${userInitialsDash}">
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
                        <div class="d-block d-md-none d-print-none"><hr></div>
                        <div class="d-none d-md-block d-print-block">${list[0]}</div>
                    </div>
                    `;
      }
    });
  });

  return html;

  function makeCellHtml(cell) {

    let cellHtml = "";

    if (cell === "HK") {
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
        if (parsed[`loggedUserInitials`]){cleaningUserInitials = parsed[`loggedUserInitials`]};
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
                            <div  class="position-absolute top-0 end-0" data-id="${userInitials}">
                                <div id="${roomId}-assigned-user-map-mode" class="d-flex justify-content-center align-items-center fw-bold small responsive-assigned-user-initials-container user-background-${userInitialsDash}">
                                    ${userInitials}
                                </div>
                            
                            </div>
                            <div class="position-absolute bottom-0 end-0 justify-content-end">
                                <div id="${roomId}-cleaning-user-map-mode" class="d-inline-flex rounded-circle align-items-center justify-content-center fw-bold small m-0 m-lg-1 twenty-four-by-twenty-four user-background-${cleaningUserInitialsDash}">
                                    ${cleaningUserInitials}
                                </div>
                            </div>
                            <button data-id="${roomId}" class="btn selectable-item position-absolute top-0 start-0 w-100 h-100" data-bs-toggle="button" aria-pressed="false">
                                            
                            </button>
                        `;

      
      if (cell == 13 || cell == 23 || cell == 25 || cell == 35)
        cellHtml += `
                            <div class="position-absolute d-flex justify-content-center bg-primary fw-bold text-white small w-100 top-100 start-50">
                                <!-- Shown ONLY on mobile/smaller screens (hidden on lg and up) -->
                                <div class="d-block d-md-none">
                                    Sh.Bath
                                </div>

                                <!-- Shown ONLY on large screens (hidden by default, shown on lg and up) -->
                                <div class="d-none d-md-block">
                                  Share Bath
                                </div>
                            </div>
                              `;
      if (cell == 23 || cell == 21)
        cellHtml += `
                            <div class="position-absolute w-100 bottom-0 start-0 wheelchair">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g transform="translate(200, 200) translate(-200, -200) scale(0.78125) translate(-144, -144)" fill="#000"><g xmlns="http://www.w3.org/2000/svg" fill="#000000"><path d="m493.86 348.83c0-8.6914-7.0469-15.742-15.742-15.742h-65.875l-3.125-15.793c-3.3867-17.059-19.949-28.148-37.008-24.766-17.059 3.3789-28.141 19.949-24.766 37.008l20.152 101.71c3.6523 18.438 19.828 31.707 38.613 31.707h92.629l55.781 101.27c5.2422 9.5156 17.215 12.98 26.734 7.7383 9.5234-5.25 12.988-17.215 7.7461-26.734l-60.141-109.13c-6.918-12.57-20.137-20.371-34.48-20.371h-65.77l-10.133-51.145h59.637c8.7031.0 15.746-7.0547 15.746-15.742z" fill="#000000" id="svg-el-0" /><path d="m311.79 374.26c7.9023-3.6289 11.367-12.973 7.7383-20.875-3.6289-7.9023-12.973-11.367-20.875-7.7383-69.141 31.73-99.48 113.52-67.738 182.66 31.723 69.148 113.51 99.488 182.66 67.746 34.047-15.617 60.262-44.438 72.613-79.805 2.8672-8.2031-1.4727-17.184-9.6758-20.051-8.2109-2.8672-17.191 1.4727-20.059 9.6758-9.5234 27.285-29.75 49.508-56.008 61.559-53.34 24.473-116.43 1.0859-140.91-52.262-24.48-53.355-1.082-116.43 52.258-140.91z" fill="#000000" id="svg-el-1" /><path d="m391.36 230.75c0 17.391-14.098 31.488-31.488 31.488-17.391.0-31.488-14.098-31.488-31.488s14.098-31.488 31.488-31.488c17.391.0 31.488 14.098 31.488 31.488" fill="#000000" id="svg-el-21" /></g></g></svg>
                            </div>
                              `;
      cellHtml += `              
                        </div>
                        `


    } else {
      cellHtml = `
                        <div class="col cell-no-border-margin">
                        </div>
                        `;
    };
    return cellHtml;
  }

};


