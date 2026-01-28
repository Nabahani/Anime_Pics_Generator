const btnEl = document.getElementById("btn");
const imgEl = document.querySelector("img");
const animeName = document.querySelector(".anime-name");

btnEl.addEventListener("click", async function () {
    try {
        await fetch('https://api.catboys.com/img').then(res => res.json()).then(data => {
            console.log(data);

        })
    } catch (error) {
        console.log("Error fetching data...")
    }
})