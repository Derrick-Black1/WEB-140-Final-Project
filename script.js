// Fade page in
$(document).ready(function() {

    $(".container").hide();
    $(".container").fadeIn(1500);

});

// Smooth scrolling
$(document).ready(function() {

    $("a[href^='#']").click(function(event) {

        event.preventDefault();

        var target = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(target).offset().top
        }, 800);

    });

});

// click to highlight table row
$("tbody tr").click(function() {

    $(this).css({
        "background-color": "#f8dce5"
    });

    $(this).find("td").css({
        "background-color": "#f8dce5"
    });

});

// Button to go back to top of page
$("body").append(
    "<button id='backToTop'>Back to Top ↑</button>"
);

$("#backToTop").css({
    "position": "fixed",
    "bottom": "20px",
    "right": "20px",
    "background": "#c47b91",
    "color": "white",
    "border": "none",
    "padding": "12px 18px",
    "border-radius": "8px",
    "cursor": "pointer",
    "display": "none",
    "z-index": "1000"
});

$(window).scroll(function() {

    if ($(this).scrollTop() > 300) {
        $("#backToTop").fadeIn();
    } else {
        $("#backToTop").fadeOut();
    }

});

$("#backToTop").click(function() {

    $("html, body").animate({
        scrollTop: 0
    }, 800);

});

// Zoom headers when hover
$("h1, h2, h3").hover(

    function() {
        $(this).css({
            "transform": "scale(1.08)",
            "transition": "transform 0.3s ease"
        });
    },

    function() {
        $(this).css({
            "transform": "scale(1)",
            "transition": "transform 0.3s ease"
        });
    }

);
