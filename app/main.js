import * as api from './API.js'
import * as ui from './UI.js'
// getData, addToBoard, titleValidator, descriptionValidator
async function init (){
  await api.getData()

}init()

ui.searchInput.addEventListener('input', api.filterData)

api.resetAPIbtn.addEventListener('click',api.resetAPI)

api.refreshBtn.addEventListener("click", function() {
    location.reload()
    api.getData()
})


// INPUT VALIDATORS
ui.titleInpt.addEventListener('input',ui.titleValidator)
ui.descriptionInpt.addEventListener('input',ui.descriptionValidator)

//search Input
ui.searchInput.addEventListener('input' , ui.searchByTitle)

//form submition
ui.creatCardForm.addEventListener('submit',(event) => {
  ui.submitForm(event)
} )
//display in boards
ui.todoElementsWrapper.addEventListener('click',(event)=>{
  ui.addToBoard(event,ui.todoElementsWrapper,"todo")
})
ui.todoElementsWrapper.addEventListener('click',(event)=>{
  ui.addToBoard(event,ui.inProgressElementsWrapper,"in-progress")
})
ui.todoElementsWrapper.addEventListener('click',(event)=>{
  ui.addToBoard(event,ui.doneElementWrapper,"done")
})


ui.openModal.addEventListener('click', function(){
  ui.ticketModal.style.display = "flex"
})

ui.HiddBtn.addEventListener('click', function(){
  ui.ticketModal.style.display = "none"
})

// ui.uiFilter.addEventListener('click', ui.openUiFilter)
ui.openUiFilter()


//UPDATE MODAL
ui.hideUpdateModalBtn.addEventListener('click', () => {
  ui.updateModal.style.display = "none"
})


ui.editeCardForm.addEventListener('submit', ui.updateForm );

ui.displayAiBtn.addEventListener('click', () => {
  ui.AiModal.style.display = "flex"

})


ui.hideAiBtn.addEventListener('click', () => {
  ui.AiModal.style.display = "none"
})

ui.showBacklogBtn.addEventListener('click', ui.showBacklog)

ui.hideBacklogBtn.addEventListener('click', ui.hideBacklog)



ui.backlogLength.textContent = `(${api.cardsDb.length} items)`