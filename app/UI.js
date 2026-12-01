
import {cardsDb,UpdateCard,deleteCard,getData} from "./API.js";

function SetLetters(name) { return /^\p{L}+(?: \p{L}+)*$/u.test(name) }
function SetDescription(dscrip) { return /^[\p{L}\p{N} .,:\n]*$/u.test(dscrip) }
function SetMaxLength(inputName, MaxLengthNum) { return inputName.maxLength = MaxLengthNum }
function setRequired(inputName, boolean) { return inputName.required = boolean }

let ticketFilter = [] // this arr for checking cases
console.log(ticketFilter);

export const backlogWrapper = document.getElementById('backlogWrapper')
export const urderedList = document.getElementById('tickeList')

//TODO
export let todoElementsWrapper = document.getElementById('todoElementsWrapper')
//inProgress
export let inProgressElementsWrapper = document.getElementById('inProgressElementsWrapper')
//DONE
export let doneElementWrapper = document.getElementById('doneElementWrapper')


export const updateModal = document.getElementById('updateModal')
export const hideUpdateModalBtn = document.getElementById('hideUpdateModalBtn')


export function displayBacklog(backloglist = cardsDb){
  urderedList.replaceChildren()
  backloglist.forEach(card => {
    
    const taskList = document.createElement('li');
    taskList.id = card.id
    taskList.classList = "flex justify-between my-2"

    const taskChecker = document.createElement('input')
    taskChecker.type = "checkbox"
    taskChecker.classList = "taskChecker"
    taskChecker.checked = true

    taskChecker.addEventListener('change', addToBoard )

    const tagsSelect = document.createElement('select')
    tagsSelect.classList = " w-32 h-10 bg-[#2A2A2D] text-white  rounded-lg border border-[#3A3A3D]  px-3 py-2 outline-none"

    card.tags.forEach(tag => {
        const tagOptions = document.createElement('option')
        tagOptions.classList = "bg-[#111113] rounded"
        tagOptions.value = tag
        tagOptions.textContent = tag
        tagsSelect.append(tagOptions)
    })
    // input.replaceWith(title)
    //post the edited value to the server
    const ticketTitleInpt = document.createElement('input')
    ticketTitleInpt.classList = "w-[30%]"
    ticketTitleInpt.value = card.title

    const statusSelect = document.createElement('select')
    statusSelect.classList = "w-32 h-10 bg-[#2A2A2D] text-white rounded-lg border border-[#3A3A3D] px-3 py-2 outline-none"

    const statusOptions = document.createElement('option')
    statusOptions.classList = " bg-[#111113] rounded "
    statusOptions.value = card.status
    statusOptions.textContent = card.status

    statusSelect.append(statusOptions)
    const editeTicketBtn = document.createElement('button')
    editeTicketBtn.textContent = "°°°"

    editeTicketBtn.addEventListener('click', function ticketEditor(){
      updateModal.style.display = "flex"
    })

    taskList.append(taskChecker, tagsSelect, ticketTitleInpt, statusSelect, editeTicketBtn)
    urderedList.append(taskList)
  })
}


export const showBacklogBtn = document.getElementById('showBacklogBtn')
export function showBacklog(){
  backlogWrapper.classList.remove('hidden')
  backlogWrapper.classList.add('flex')
}


export const hideBacklogBtn = document.getElementById('HiddBacklogBtn')
export function hideBacklog(){
  backlogWrapper.classList.add('hidden')
  backlogWrapper.classList.remove('flex')
}


export let ticketModal = document.getElementById("ticketModal")
export let creatCardForm = document.getElementById('creatCardForm')
export let openModal = document.getElementById("openModal")

let addBtn = document.getElementById("addBtn")
export let HiddBtn = document.getElementById("HiddBtn")

export let titleInpt = document.getElementById("titleInpt")
export let descriptionInpt = document.getElementById("descriptionInpt")

let statusSelection = document.getElementById("statusSelection")
let prioritySelection = document.getElementById("prioritySelection")

let modalBtnsSpn = document.getElementById('modalBtnsSpn')




const tickeList = document.getElementById('tickeList')
//YOU CAN ADD EVENT TO CHECKBOXS AND ASSIGN CHACKED AS DEFAULT ONCE IT CHECKED ADD TO BOARD
// tickeList.addEventListener('click',)
//EVENT function
export function addToBoard(event,ticketWrapper,ticketStatus){

  let selectedTitle = event.target.value
  let ticketId = document.createElement('input')
  ticketId.type = 'hidden'
  

  let selectedTicket = ticketFilter.find(ticket => 
  ticket.title === selectedTitle && ticket.status === ticketStatus
    && ticket.id === ticketId
  )
 let boardSpn = document.createElement('span')
  boardSpn.classList.add("bg-[#2A2A2D]","rounded-md","ticketCards")
 ticketId.value = selectedTicket.id

let boardTitle = document.createElement('h3')
boardTitle.classList.add("ticketTitle")
boardTitle.value = selectedTicket.title
boardTitle.textContent = selectedTicket.title

  let prioritySelection = document.createElement('select')
  let priorityOptions = document.createElement('option')
  priorityOptions.classList.add("bg-[#2A2A2D]","rounded-md")

   priorityOptions.textContent = selectedTicket.priority
  priorityOptions.value = selectedTicket.priority

 let editebtn = document.createElement('img')
 editebtn.src = "./assets/edite.svg"

 prioritySelection.append(priorityOptions)
 boardSpn.append(boardTitle,prioritySelection,editebtn,deleteBtn)
 ticketWrapper.append(boardSpn)

}



export function titleValidator(){
  let msg = document.querySelector('.msg')
  let titleValue = titleInpt.value
  localStorage.setItem("ticketTitle", titleValue)
  try {
    msg.textContent = ''
    titleInpt.style.outline = ""
    setRequired(titleInpt,true)
    SetMaxLength(titleInpt,100)
    if (titleValue.trim() == ``) { throw new Error(`ticket title is a must`)}
    if (!SetLetters(titleValue)) { throw new Error(`Invalid title, Only Letters are valid`, titleInpt.style.outline = "solid 1px red") }
    return true
  } catch (error) {
    msg.textContent = error.message
    return false
  }
}

export function descriptionValidator(){
  let msg = document.querySelector('.msg')
  let descriptionValue = descriptionInpt.value
  localStorage.setItem("ticketTitle", descriptionValue)
  try {
    msg.textContent = ''
    descriptionInpt.style.outline = ""
    setRequired(descriptionInpt,false)
    SetMaxLength(descriptionInpt,500)
    // if (descriptionValue.trim() == ``) { throw new Error(``) }
    if (!SetDescription(descriptionValue)) { throw new Error(`Only Letters and Numbers Are Valid`, descriptionInpt.style.outline = "solid 1px red") }
    return true
  } catch (error) {
    msg.textContent = error.message
    return false
  }
}

let hiddenId = document.getElementById('hiddenId')
// export let todoSelection = document.getElementById('todoSelection')
// export let inProgressSelection = document.getElementById('inProgressSelection')
// export let doneSelection = document.getElementById('doneSelection')

export function submitForm(event){
  
  event.preventDefault()
  if (!titleValidator()) {
    return false
  }
  if (!descriptionValidator()) {
    return false
  }
  let newTicket = {
    id : crypto.randomUUID,
    tags : [],
    title : titleInpt.value,
    description : descriptionInpt.value,
    status : statusSelection.value,
    priority : prioritySelection.value,
  }

  if (!cardsDb.includes(newTicket)) {
    cardsDb.unshift(newTicket)
  }
  
  ticketModal.style.display = "none"
  creatCardForm.reset()
  displayBacklog()
}

export function updateForm(){
  // let newOption = document.createElement('option')
  // newOption.classList.add("bg-[#2A2A2D]","rounded-md")
  // newOption.style.color = "white"

  // newOption.value = newTicket.title
  // newOption.textContent = newTicket.title
  
  // let newOption = document.createElement('option')
  // newOption.classList.add("bg-[#2A2A2D]","rounded-md")
  // newOption.style.color = "white"

  // newOption.value = newTicket.title
  // newOption.textContent = newTicket.title
}


export let searchInput =  document.getElementById('searchInput')
export function searchByTitle(event) {
  let inputText = event.target.value.toLowerCase().trim()

  let boardCards = document.querySelectorAll('.ticketCards')

  boardCards.forEach(card => {
    let boardTitles = card.querySelector('.ticketTitle')
    let titlesText = boardTitles.textContent.toLowerCase()

    if (titlesText.includes(inputText)) {
      card.style.display = "flex"
    }else{
      card.style.display = "none"
    }
  })

  let filteredTickets = ticketFilter.filter(ticket => ticket.title.toLowerCase().includes(inputText.toLowerCase().trim()))
  // console.log(ticketFilter);
  
  return filteredTickets
}

export let uiFilter = document.getElementById('uiFilter')
export let filterSpn = document.getElementById('filterSpn')

export function openUiFilter(){
  let prioritySelect = document.getElementById('PriorityFilter')
  prioritySelect.classList.add("bg-[#2A2A2D]","rounded-md")

  let membersSelect = document.getElementById('membersFilter')
  membersSelect.classList.add("bg-[#2A2A2D]","rounded-md")
  
  cardsDb.forEach(card => {
    if (!ticketFilter.includes(card.priority)) {
      ticketFilter.push(card.priority)
      let priorityOptions = document.createElement('option')
      priorityOptions.style.color = 'white'
      priorityOptions.textContent = card.priority
      priorityOptions.value = card.priority
      prioritySelect.append(priorityOptions)
      
    }
    if(!ticketFilter.includes(card.assignee)){
      ticketFilter.push(card.assignee)
      let membersOptions = document.createElement('option')
      membersOptions.style.color = 'white'
      membersOptions.textContent = card.assignee
      membersOptions.value = card.assignee
      membersSelect.append(membersOptions)

    }
  })
  // filterSpn.append(prioritySelect,membersSelect)
}
// openUiFilter()


export function deleteUiCard(){
          let deleteBtn = document.createElement('button')

        deleteBtn.textContent = 'Delete'

        deleteBtn.addEventListener('click', async function() {

          try {
            await deleteCard(selectedTicket.id)

          } catch (error) {
            console.error(error)
          }
        })
}

export const AiModal = document.getElementById('AiModal')
export const displayAiBtn = document.getElementById('displayAiBtn')
export const hideAiBtn = document.getElementById('hideAiBtn')

