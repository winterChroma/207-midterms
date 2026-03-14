let hamburger = document.getElementById("hamburger")
let navbar = document.getElementById("navbar")
let headerHRs = document.getElementsByClassName("header-hr")

hamburger.addEventListener("click", ()=> {
    if (navbar.classList.contains("responsive")) {
        navbar.classList.remove("responsive")
        for (let hr of headerHRs) {
            hr.classList.remove("responsive")
        }
    } else {
        navbar.classList.add("responsive")
        for (let hr of headerHRs) {
            hr.classList.add("responsive")
        }
    }
})

let funFact = document.getElementById("fun-fact")
let funFactBtn = document.getElementById("fun-fact-btn")
let isFunFactVisible = false

function showFunFact() {
    if(isFunFactVisible) {
        funFact.style.display = "none"
        funFactBtn.innerText = "Click here for a fun fact"
        isFunFactVisible = false
    } else {
        funFact.style.display = "block"
        funFactBtn.innerText = "Hide fun fact"
        isFunFactVisible = true
    }

}

