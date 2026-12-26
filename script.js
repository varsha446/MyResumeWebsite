document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio Loaded Successfully!");

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            if (window.jQuery) {
                $("#successMessage").hide().text("Thank you, " + name + "! Your message has been submitted successfully.").fadeIn(800);
            } else {
                document.getElementById("successMessage").textContent =
                    "Thank you, " + name + "! Your message has been submitted successfully.";
            }

            form.reset();
        });
    }

});


// jQuery project card interaction
if (window.jQuery) {
    $(document).ready(function () {
        $(".project-card").hover(
            function () {
                $(this).stop().animate({ padding: "35px" }, 200);
            },
            function () {
                $(this).stop().animate({ padding: "30px" }, 200);
            }
        );
    });
}


// Back to Top using jQuery
if (window.jQuery) {
    $(document).ready(function () {
        $("body").append('<button id="backToTop">↑</button>');

        $("#backToTop").css({
            position: "fixed",
            bottom: "25px",
            right: "25px",
            padding: "12px 18px",
            border: "none",
            borderRadius: "50%",
            background: "#5146c8",
            color: "white",
            fontSize: "22px",
            cursor: "pointer",
            display: "none",
            zIndex: "999"
        });

        $(window).scroll(function () {
            if ($(this).scrollTop() > 200) {
                $("#backToTop").fadeIn();
            } else {
                $("#backToTop").fadeOut();
            }
        });

        $("#backToTop").click(function () {
            $("html, body").animate({ scrollTop: 0 }, 600);
        });
    });
}

