let to_do_list;
let types;

if (!localStorage.getItem("to_do_list")) {
  to_do_list = [];
} else {
  to_do_list = JSON.parse(localStorage.getItem("to_do_list"));
}

if (!localStorage.getItem("types")) {
  types = [];
} else {
  types = JSON.parse(localStorage.getItem("types"));
}
function createType(){
    let input = document.getElementById("new_type_name")
    types.push(input.value)
    loadTypes()
    saveToLocalStorage()
}
function loadTypes(){
    const type_option = document.getElementById("type")
    type_option.innerHTML = ""
    for (let i = 0; i < types.length; i++) {
    const option = document.createElement("option");
    option.value = types[i];
    option.textContent = types[i];
    type_option.appendChild(option);
    }
}
function addToDoList(){
    let input = document.getElementById("to_do_name").value
    let type = document.getElementById("type").value
    const ToDo = {
        name: input,
        type: type,
        progress: "Not_started",
        info: null
    }
    to_do_list.push(ToDo)
    saveToLocalStorage()
    displayToDoList()
}
function saveToLocalStorage(){
    localStorage.setItem("to_do_list", JSON.stringify(to_do_list));
    localStorage.setItem("types", JSON.stringify(types));
}
function displayToDoList(){
    const holder = document.getElementById("to_do_list")
    holder.innerHTML = ""
    for(let i = 0; i < to_do_list.length; i++){
        const card = document.createElement("div")
        card.classList.add("card")
        card.id = to_do_list[i].name

        const div = document.createElement("div")
        div.classList.add("card_holder")
        div.innerHTML = `
            <div class="text">
                <h2 class="name">${to_do_list[i].name}</h2>
                <p class="type" >${to_do_list[i].type}</p>
            </div>
        `
        if(to_do_list[i].progress == "Not_started"){
            let buttons = document.createElement("div")
            buttons.classList.add("buttons")
            buttons.innerHTML = `
                <button class="Not_started progress active" id="a${to_do_list[i].name}" onclick="changeProgress(0, ${i})">Not started</button>
                <button class="In_work progress" id="b${to_do_list[i].name}" onclick="changeProgress(1, ${i})"></button>
                <button class="Done progress" id="c${to_do_list[i].name}" onclick="changeProgress(2, ${i})"></button>
            `
            div.appendChild(buttons)
        } else if(to_do_list[i].progress == "In_work"){
            let buttons = document.createElement("div")
            buttons.classList.add("buttons")
            buttons.innerHTML = `
                <button class="Not_started progress" id="a${to_do_list[i].name}" onclick="changeProgress(0, ${i})"></button>
                <button class="In_work progress active" id="b${to_do_list[i].name}" onclick="changeProgress(1, ${i})">In work</button>
                <button class="Done progress" id="c${to_do_list[i].name}" onclick="changeProgress(2, ${i})"></button>
            `
            div.appendChild(buttons)
        } else if(to_do_list[i].progress == "Done"){
            let buttons = document.createElement("div")
            buttons.classList.add("buttons")
            buttons.innerHTML = `
                <button class="Not_started progress" id="a${to_do_list[i].name}" onclick="changeProgress(0, ${i})"></button>
                <button class="In_work progress" id="b${to_do_list[i].name}" onclick="changeProgress(1, ${i})"></button>
                <button class="Done progress active" id="c${to_do_list[i].name}" onclick="changeProgress(2, ${i})">Done</button>
            `
            div.appendChild(buttons)
        }
        div.innerHTML += `
            <div class="Open_Close">
                <img src="/pngtree-chevron-vector-icon-design-illustration-png-image_6585434.png" alt="fold" class="open_close_button" onclick="showInfo(button${i}, ${i})" id="button${i}">
            </div>
        `
        div.innerHTML += `
            <div class="deleat">
                <img src="/delete-button-6030454_1280.webp" alt="" class="deleat_button" id="deleat${i}" onclick="deleatFromList(${i})">
            </div>
        `
        info = document.createElement("div")
        info.classList.add("info")
        info.id = `infoholder${i}`
        info.innerHTML = `
            <h2 class="info_text">Info:</h2>
            <textarea name="" id="Info${i}" class="text_era" onkeyup="saveInfo(${i}, Info${i})">${to_do_list[i].info}</textarea>
        `

        card.appendChild(div)

        card.appendChild(info)

        holder.appendChild(card)
    }
    if (holder.innerHTML == ""){
            p = document.createElement("p")
            p.innerHTML = "Its empty here, try creating a new ToDo"
            p.id = "empty"

            holder.appendChild(p)
        }
}
function changeProgress(progress, i){
    if(progress == 0){
        to_do_list[i].progress = "Not_started"
    } else if(progress == 1){
        to_do_list[i].progress = "In_work"
    } else if(progress == 2){
        to_do_list[i].progress = "Done"
    }
    saveToLocalStorage()
    displayToDoList()
}
function showCards(){
    let option = document.getElementById("progress_search").value
    if(option !== "All"){
        for(let i = 0; i < to_do_list.length; i++){
            console.log(to_do_list[i].name)
            console.log(document.getElementById(to_do_list[i].name))
            if(option == to_do_list[i].progress){
                document.getElementById(to_do_list[i].name).style.display = "flex"
            } else{
                console.log("display none")
                document.getElementById(to_do_list[i].name).style.display = "none"
            }
        }
    } else{
        for(let i = 0; i < to_do_list.length; i++){
        document.getElementById(to_do_list[i].name).style.display = "flex"     
        }
    }
}   
function saveInfo(number, id){
    let input = id.value
    to_do_list[number].info = input
    saveToLocalStorage()
}
function showInfo(id, number){
    let button = id
    let infoholder = document.getElementById(`infoholder${number}`)
    console.log(document.getElementById(`infoholder${number}`))
    if(button.classList.contains("active")){
        button.classList.remove("active")
        infoholder.classList.remove("show")
        infoholder.classList.add("hide")
        button.classList.add("rotate-back")
        button.classList.remove("rotate")
    } else{
        button.classList.add("active")
        infoholder.classList.add("show")
        infoholder.classList.remove("hide")
        button.classList.add("rotate")
        button.classList.remove("rotate-back")
    }
}
function deleatFromList(i){
    to_do_list.splice(i, 1);
    saveToLocalStorage()
    displayToDoList()
}
function togglePopUp(type, value){
    if(type == 1){
        if(value == 1){
            document.getElementById("new_type").classList.add("display")
        } else if(value == 2){
            document.getElementById("new_type").classList.remove("display")
        }
    }else if(type == 2){
        if(value == 1){
            document.getElementById("new").classList.add("display")
        } else if(value == 2){
            document.getElementById("new").classList.remove("display")
        }
    }
    if(value == 1){
        document.getElementById("popups").classList.add("display")
    } else if(value == 2){
        document.getElementById("popups").classList.remove("display")
    }
}
displayToDoList()
loadTypes()
function displayId(id){
    console.log(document.getElementById(id))
    return(document.getElementById(id))
}