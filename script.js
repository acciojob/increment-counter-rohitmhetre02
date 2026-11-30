
let count = 0;

let value = document.getElementById("counter");
let increase = document.getElementById("incrementBtn");

increase.addEventListener("click", () => {
    alert(count);
    count++;
    value.textContent = count;
});
