const form = document.querySelector("form")
const input = document.querySelector("input")
const ul = document.querySelector("ul")
const alertMessage = document.querySelector(".alertMessage")
const close = document.querySelector(".close-message")
let alertTimeOut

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
    clearTimeout(alertTimeOut)
    
    alertTimeOut = setTimeout(() => {
        alertMessage.classList.add("hidden")
    }, 3000)
}

function escapeHTML(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
}


function createItem(item) {
    const li = document.createElement("li")
    const safeItem = escapeHTML(item)
    const id = "id-" + Date.now()
    li.innerHTML = `
        <div>
            <input type="checkbox" id="${id}">
            <label for="${id}">${safeItem}</label>
        </div>
        <img src="src/images/delet-icon.svg" alt="" class="delet" tabindex="0">
    `
    ul.appendChild(li)
}