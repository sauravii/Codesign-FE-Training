const btnRegister = document.getElementById("btn-register")
const btnExplore = document.getElementById("btn-explore")

btnRegister.addEventListener("click", (e) => {
    e.preventDefault()
    alert("Hai, Button Register di Klik :)")
})

btnExplore.addEventListener("click", (e) => {
    e.preventDefault()
    alert("Hai, Button Explore Now di Klik :)")
})