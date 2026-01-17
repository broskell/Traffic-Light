const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

function resetLights() {
    red.style.backgroundColor = "rgba(255, 0, 0, 0.336)";
    yellow.style.backgroundColor = "rgba(255, 255, 0, 0.434)";
    green.style.backgroundColor = "rgba(0, 128, 0, 0.414)";
}

(function startTrafficLight() {
    function runTrafficLight() {
        resetLights();
        red.style.backgroundColor = "red";

        setTimeout(function () {

            resetLights();
            yellow.style.backgroundColor = "yellow";

            setTimeout(function () {

                resetLights();
                green.style.backgroundColor = "green";

            }, 1000);

        }, 3000);
    }

    runTrafficLight();

    setInterval(runTrafficLight, 7000);

})();
