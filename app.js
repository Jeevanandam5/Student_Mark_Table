// Create the Constructor 

function Mark(Name ,Tamil, English, Maths, Science, Social, Percentage) {

    this.Name = Name
    this.Tamil = Tamil;
    this.English = English;
    this.Maths = Maths
    this.Science = Science
    this.Social = Social
    this.Percentage = Percentage
}

// UI controller

function UI() {

    UI.prototype.addToMarkList = function (mark) {

        const list = document.querySelector("#book-list")

        const row = document.createElement("tr")

        row.innerHTML = `
            <td>${mark.Name}</td>
            <td>${mark.Tamil}</td>
            <td>${mark.English}</td>
            <td>${mark.Maths}</td>
            <td>${mark.Science}</td>
            <td>${mark.Social}</td>
            <td>${formatPercentageForDisplay(mark.Percentage)}</td>
            <td class="delete">
                <span class="btn btn-danger">X</span>
            </td>
            `;

        list.appendChild(row)

        console.log(list)
    }

    UI.prototype.percentageAdd = function(tamil , english , maths, science, social, index){

        const t = Number(tamil)
        const e = Number(english)
        const m = Number(maths)
        const s = Number(science)
        const ss = Number(social)


        index = typeof index === "number" && index > 0 ? index : 100

        const total = index*5

        const sum = t + e + m + s + ss

        const row = (sum / total) * 100

        return Math.round(row * 100) / 100;
        
    }

    UI.prototype.clearList = function () {
        const name = document.querySelector("#Name").value = ""
        const tamil = document.querySelector("#Tamil").value = ""
        const english = document.querySelector("#English").value = ""
        const maths = document.querySelector("#Maths").value = ""
        const science = document.querySelector("#Science").value = ""
        const social = document.querySelector("#Social").value = ""

    }

    UI.prototype.clearTask = function () {
        document.querySelector("#book-list").innerHTML = ""
    }

    UI.prototype.clearMarkList = function (item) {
        item.remove()
    }

}

// Store Local Storage
function Storage() {

    Storage.prototype.setItemToLocalStorage = function (mark) {

        const marks = JSON.parse(localStorage.getItem("marks")) || []

        marks.push(mark)

        localStorage.setItem("marks", JSON.stringify(marks))

        console.log(marks)
    }

    Storage.prototype.populateList = function () {

        const marks = JSON.parse(localStorage.getItem("marks")) || []

        const list = document.querySelector("#book-list")

        marks.forEach(function (mark) {

            const row = document.createElement("tr")

            row.innerHTML = `
                <td>${mark.Name}</td>
                <td>${mark.Tamil}</td>
                <td>${mark.English}</td>
                <td>${mark.Maths}</td>
                <td>${mark.Science}</td>
                <td>${mark.Social}</td>
                <td>${formatPercentageForDisplay(mark.Percentage)}</td>
                <td class="delete">
                    <span class="btn btn-danger">X</span>
                </td>`;

            list.appendChild(row)

            console.log(list)
        })
    }

    Storage.prototype.localStoragePercentageAdd = function (tamil , english , maths, science, social, index){

        const t = Number(tamil)
        const e = Number(english)
        const m = Number(maths)
        const s = Number(science)
        const ss = Number(social)

        index = typeof index === "number" && index > 0 ? index : 100

        const total = index*5

        const sum = t + e + m + s + ss

        const row = (sum / total) * 100

        return Math.round(row * 100) / 100;
    }

    Storage.prototype.clearLocalStorage = function(){

        localStorage.removeItem("marks")
    }
}

function formatPercentageForDisplay(pct) {
  if (typeof pct !== "number" || isNaN(pct)) return "0.00%";
  return pct.toFixed(2) + "%";
}


// Add Task

document.querySelector("#form-collection").addEventListener("submit", function (e) {

    e.preventDefault()

    // console.log(e)

    const name = document.querySelector('#Name').value
    const tamil = document.querySelector("#Tamil").value
    const english = document.querySelector("#English").value
    const maths = document.querySelector("#Maths").value
    const science = document.querySelector("#Science").value
    const social = document.querySelector("#Social").value

    const ui = new UI()

    const ls = new Storage()


    if (name === "" || tamil === "" || english === "" || maths === "" || science === "" || social === "") {

        alert("please Fill all details", "danger")

    } else {

        const percentage = ui.percentageAdd( tamil , english , maths , science , social )

        const localPercentage = ls.localStoragePercentageAdd(tamil , english , maths , science , social )


        const mark = new Mark(name ,tamil, english, maths ,science, social, percentage)

        ui.addToMarkList(mark)

        // LocalStorage
        ls.setItemToLocalStorage(mark)

        ui.clearList()
    }


})

// Add domcontentloader to ls

document.addEventListener("DOMContentLoaded", function () {

    const ls = new Storage()

    ls.populateList()
})

// delete task

document.querySelector("#book-list").addEventListener("click", function (e) {

    if (e.target.parentElement.classList.contains("delete")) {
        const ui = new UI()

        ui.clearTask(e.target.parentElement)
    }

    console.log(e.target.parentElement.classList.contains("delete"))
})


// Clear All the task
document.querySelector("#clear").addEventListener("click", function () {

    const item = document.querySelector("#book-list")

    console.log(item)

    const ui = new UI()

    ui.clearMarkList(item)

    // remove LocalStorage
    const ls = new Storage()

    ls.clearLocalStorage(item)
})