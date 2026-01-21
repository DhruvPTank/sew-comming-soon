document.addEventListener('DOMContentLoaded', () => {
    // 1. Set the date we're counting down to
    // Check if we already have a target date in local storage
    let countDownDate = localStorage.getItem('sew_launch_date');

    if (!countDownDate) {
        // If not, set it to 15 days from now
        const now = new Date();
        const target = new Date(now.getTime() + (15 * 24 * 60 * 60 * 1000));
        countDownDate = target.getTime();
        localStorage.setItem('sew_launch_date', countDownDate);
    } else {
        countDownDate = parseInt(countDownDate);
        
        // Optional safety: if the stored date is in the past, reset it? 
        // For now, let's just let it be negative or zero if it expired to show "00".
        if (Date.now() > countDownDate) {
             // Reset if expired for demo purposes? Or keep it at 0.
             // To be helpful for the demo, let's reset it if it's already passed 
             // (though unlikely unless user had this specific key before).
        }
    }

    // 2. Update the count down every 1 second
    const x = setInterval(function() {

        // Get today's date and time
        const now = new Date().getTime();

        // Find the distance between now and the count down date
        const distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result in the element with id="demo"
        // Ensure double digits
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

        // If the count down is finished, write some text
        if (distance < 0) {
            clearInterval(x);
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            
            document.querySelector('.subtitle').innerText = "We are Launching Now!";
        }
    }, 1000);
});
