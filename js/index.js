  
//   Set the current year in the footer
  
  document.getElementById("year").textContent = new Date().getFullYear();





document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // POPUP 1
    // =========================

    const popup = document.getElementById("popup");
    const openBtn = document.getElementById("openPopup");
    const closeBtn = document.getElementById("closePopup");

    openBtn.addEventListener("click", function (e) {
        e.preventDefault();
        popup.classList.add("active");
    });

    closeBtn.addEventListener("click", function () {
        popup.classList.remove("active");
    });

    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.classList.remove("active");
        }
    });



    // =========================
    // POPUP 2
    // =========================

    const popupOverlay = document.getElementById("popupOverlay");
    const openPopupBtn = document.getElementById("openPopupBtn");
    const closePopupBtn = document.getElementById("closePopupBtn");

    openPopupBtn.addEventListener("click", function (e) {
        e.preventDefault();
        popupOverlay.classList.add("active");
    });

    closePopupBtn.addEventListener("click", function () {
        popupOverlay.classList.remove("active");
    });

    popupOverlay.addEventListener("click", function (e) {
        if (e.target === popupOverlay) {
            popupOverlay.classList.remove("active");
        }
    });



    // =========================
    // POPUP 3
    // =========================

    const tripPopupWrapper = document.getElementById("tripPopupWrapper");
    const tripPopupOpen = document.getElementById("tripPopupOpen");
    const tripPopupClose = document.getElementById("tripPopupClose");

    tripPopupOpen.addEventListener("click", function (e) {
        e.preventDefault();
        tripPopupWrapper.classList.add("active");
    });

    tripPopupClose.addEventListener("click", function () {
        tripPopupWrapper.classList.remove("active");
    });

    tripPopupWrapper.addEventListener("click", function (e) {
        if (e.target === tripPopupWrapper) {
            tripPopupWrapper.classList.remove("active");
        }
    });

});




// tab section packeges

        function openTab(evt, trailName) {
            var i, tabcontent, tablinks;

            // Hide all tab contents
            tabcontent = document.getElementsByClassName("tab-content");
            for (i = 0; i < tabcontent.length; i++) {
                tabcontent[i].style.display = "none";
                tabcontent[i].classList.remove("active");
            }

            // Remove "active" class from all tab headers
            tablinks = document.getElementsByClassName("tab-item");
            for (i = 0; i < tablinks.length; i++) {
                tablinks[i].classList.remove("active");
            }

            // Show current tab and add active class to clicked header
            document.getElementById(trailName).style.display = "block";
            evt.currentTarget.classList.add("active");
        }

