import * as api from './API.js'
import * as ui from './UI.js'
// getData, addToBoard, titleValidator, descriptionValidator
await api.getData()

api.resetAPIbtn.addEventListener('click',api.resetAPI)

api.refreshBtn.addEventListener("click", function() {
    location.reload()
    api.getData()
})



// //TODO
// ui.todoSelection.addEventListener('change', (event) => {
//   ui.addToBoard(event,ui.todoElementsWrapper,'todo')
// })
// //inProgress
// ui.inProgressSelection.addEventListener('change', (event) => {
//   ui.addToBoard(event,ui.inProgressElementsWrapper, 'in-progress')
// } )
// //DONE
// ui.doneSelection.addEventListener('change', (event) => {
//   ui.addToBoard(event,ui.doneElementWrapper, 'done')
// } )





// INPUT VALIDATORS
ui.titleInpt.addEventListener('input',ui.titleValidator)
ui.descriptionInpt.addEventListener('input',ui.descriptionValidator)

//search Input
ui.searchInput.addEventListener('input' , ui.searchByTitle)

//form submition
ui.creatCardForm.addEventListener('submit',(event) => {
  ui.submitForm(event)
} )

ui.openModal.addEventListener('click', function(){
  ui.ticketModal.style.display = "flex"
})
ui.HiddBtn.addEventListener('click', function(){
  ui.ticketModal.style.display = "none"
})

// ui.uiFilter.addEventListener('click', ui.openUiFilter)
ui.openUiFilter()


//UPDATE MODAL
ui.updateHidden.addEventListener('click', () => {
  ui.updateModal.style.display = "none"
})

