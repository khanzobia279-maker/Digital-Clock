

// Digital Clock
function updateClock() {

    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let milliseconds = now.getMilliseconds(); 
    let seconds = now.getSeconds();
    document.getElementById("h1").innerHTML = `${hours} : ${minutes} : ${seconds} : ${milliseconds}`; 
}
setInterval(updateClock, 1000);







// Made by Smit Batch-18 Student Zobia Khan
