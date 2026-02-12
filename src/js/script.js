const form = document.querySelector("form")
const input = document.querySelector("input")
const ul = document.querySelector("ul")
const alertMessage = document.querySelector(".alertMessage")
const close = document.querySelector(".close-message")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const value = input.value.trim()
    if(value !== ""){
        createItem(value)
        input.value = ""
        input.focus()
    }else{
        alert("Não foi possível adicionar um novo item, preencha corretamente.")
    }
})

ul.addEventListener("click", (e) => {
    const isClassDelet = e.target.classList.contains("delet")
    if(isClassDelet){
        e.target.closest("li").remove()
        showAlertMessage()
    }
})

close.addEventListener("click", () => {
    alertMessage.classList.add("hidden")
})

function showAlertMessage() {
    alertMessage.classList.remove("hidden")

    setTimeout(() => {
        alertMessage.classList.add("hidden")
    }, 3000)
}

function createItem(item) {
    const li = document.createElement("li")
    const id = "id-" + Date.now()
    li.innerHTML = `
        <div>
            <input type="checkbox" id="${id}">
            <label for="${id}">${item}</label>
        </div>
        <img src="src/images/delet-icon.svg" alt="" class="delet">
    `
    ul.appendChild(li)
}