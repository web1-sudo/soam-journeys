  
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






    //   script for accordion in mobile view for tab section

        function toggleAccordion(element) {

            const currentItem = element.parentElement;
            const currentBody = currentItem.querySelector(".accordion-body");

            // Check if current accordion is already open
            const isActive = currentItem.classList.contains("active");

            // Close all accordions
            document.querySelectorAll(".accordion-item").forEach((item) => {

                item.classList.remove("active");

                item.querySelector(".accordion-body")
                    .classList.remove("active");
            });

            // If clicked accordion was closed, open it
            // If already open, it stays closed
            if (!isActive) {

                currentItem.classList.add("active");
                currentBody.classList.add("active");
            }
        }
   


//   Updated script for tab section to handle circle colors and active states more robustly
                function openTab(evt, trailName) {
            // 1. Hide all tab contents
            const tabContent = document.getElementsByClassName("tab-content");
            for (let i = 0; i < tabContent.length; i++) {
                tabContent[i].classList.remove("active");
                tabContent[i].style.display = "none";
            }

            // 2. Handle Tab Headers and Reset Circle Colors
            const tabLinks = document.getElementsByClassName("tab-item");
            for (let i = 0; i < tabLinks.length; i++) {
                tabLinks[i].classList.remove("active");

                const circle = tabLinks[i].querySelector('.circle');
                if (circle) {
                    // REMOVE both green and navy, then add blue as the default "off" state
                    circle.classList.remove('green', 'navy');
                    circle.classList.add('blue');
                }
            }

            // 3. Activate the clicked tab
            const selectedTab = evt.currentTarget;
            selectedTab.classList.add("active");

            const activeCircle = selectedTab.querySelector('.circle');
            if (activeCircle) {
                // REMOVE blue and navy, then add green as the "on" state
                activeCircle.classList.remove('blue', 'navy');
                activeCircle.classList.add('green');
            }

            // 4. Show the corresponding content
            const target = document.getElementById(trailName);
            if (target) {
                target.style.display = "block";
                target.classList.add("active");
            }
        } 