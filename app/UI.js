//when click + in board display modale of add and its status shouls be based on board btn
//drag and drop to change board try to change the priority
import { cardsDb, updateData } from "./API.js";

function SetLetters(name) { return /^\p{L}+(?: \p{L}+)*$/u.test(name);}
function SetDescription(dscrip) {return /^[\p{L}\p{N} .,:\n]*$/u.test(dscrip);}
function SetMaxLength(inputName, MaxLengthNum) {return (inputName.maxLength = MaxLengthNum);}
function setRequired(inputName, boolean) {return (inputName.required = boolean);}

let ticketFilter = []; // this arr for checking cases

export const searchInput = document.getElementById("searchInput");
export const backlogWrapper = document.getElementById("backlogWrapper");
export const urderedList = document.getElementById("tickeList");

export const openModal = document.getElementById("openModal");
export const HiddBtn = document.getElementById("HiddBtn");

export const updateModal = document.getElementById("updateModal");
export const hideUpdateModalBtn = document.getElementById("hideUpdateModalBtn");

//To Insert Tickets into the board
/* TODO*/ export let todoElementsWrapper = document.getElementById("todoElementsWrapper",)
/*inProgress*/ export let inProgressElementsWrapper = document.getElementById("inProgressElementsWrapper",);
/*DONE*/ export let doneElementWrapper = document.getElementById("doneElementWrapper");

export function displayBacklog(backloglist = cardsDb) {
  urderedList.replaceChildren();

  todoElementsWrapper.replaceChildren();
  inProgressElementsWrapper.replaceChildren();
  doneElementWrapper.replaceChildren();

  backloglist.forEach((card) => {
    const taskList = document.createElement("li");
    taskList.classList = "flex justify-between my-2";

    const taskChecker = document.createElement("input");
    taskChecker.type = "checkbox";
    taskChecker.classList = "taskChecker";
    taskChecker.dataset.id = card.id;
    taskChecker.checked = true;

    taskChecker.addEventListener("change", (event) => {
      if (card.status === "todo") {
        //it taks three params addToBoard(event,ticketWrapper,ticketStatus)
        addToBoard(event, todoElementsWrapper, "todo");
      }
      if (card.status === "in-progress") {
        addToBoard(event, inProgressElementsWrapper, "in-progress");
      }
      if (card.status === "done") {
        addToBoard(event, doneElementWrapper, "done");
      }
    });

    const tagsSelect = document.createElement("select");
    tagsSelect.classList =
      " w-32 h-10 bg-[#2A2A2D] text-white  rounded-lg border border-[#3A3A3D]  px-3 py-2 outline-none";

    card.tags.forEach((tag) => {
      const tagOptions = document.createElement("option");
      tagOptions.classList = "bg-[#111113] rounded";
      tagOptions.value = tag;
      tagOptions.textContent = tag;
      tagsSelect.append(tagOptions);
    });
    // input.replaceWith(title)
    //post the edited value to the server
    const ticketTitleInpt = document.createElement("input");
    ticketTitleInpt.classList = "w-[30%]";
    ticketTitleInpt.value = card.title;

    const statusSelect = document.createElement("select");
    statusSelect.classList =
      "w-32 h-10 bg-[#2A2A2D] text-white rounded-lg border border-[#3A3A3D] px-3 py-2 outline-none";

    const statusOptions = document.createElement("option");
    statusOptions.classList = " bg-[#111113] rounded ";
    statusOptions.value = card.status;
    statusOptions.textContent = card.status;

    statusSelect.append(statusOptions);

    const editeTicketBtn = document.createElement("button");
    editeTicketBtn.textContent = "°°°";

    editeTicketBtn.addEventListener("click", () => {
    fillUpdateForm(card)
})

    taskList.append(
      taskChecker,
      tagsSelect,
      ticketTitleInpt,
      statusSelect,
      editeTicketBtn,
    )

    urderedList.append(taskList)
    taskChecker.dispatchEvent(new Event("change"))
  });
}

export const checkAllBacklog = document.getElementById("checkAllBacklog")
checkAllBacklog.addEventListener("change", () => {
  const taskChecker = document.querySelectorAll(".taskChecker")
  taskChecker.forEach((checker) => {
    checker.checked = checkAllBacklog.checked;
  });
});

export const showBacklogBtn = document.getElementById("showBacklogBtn");

export function showBacklog() {
  backlogWrapper.classList.remove("hidden");
  backlogWrapper.classList.add("flex");
}

export const hideBacklogBtn = document.getElementById("HiddBacklogBtn")
export function hideBacklog() {
  backlogWrapper.classList.add("hidden");
  backlogWrapper.classList.remove("flex");
}

//EVENT function
export function addToBoard(event, ticketWrapper, ticketStatus) {
  const selectedId = event.target.dataset.id;
  // const isChecked = event.target.checked
  let selectedTicket = cardsDb.find(
    (ticket) => ticket.id == selectedId && ticket.status == ticketStatus,
  );
  // console.log(selectedId, ticketStatus, selectedTicket);
  const isCardAded = document.querySelector(`input[id="${selectedId}"]`);
  // if (!isChecked) {
  //   isCardAded.remove()
  //   return
  // }
  if (isCardAded) {
    return;
  }

  let ticketId = document.createElement("input");
  ticketId.type = "hidden";
  ticketId.id = selectedTicket.id;

  let boardSpn = document.createElement("span");
  boardSpn.classList.add("bg-[#2A2A2D]", "rounded-md", "ticketCards");
  boardSpn.dataset.id = selectedTicket.id;

  let boardTitle = document.createElement("h3");
  boardTitle.classList = "ticketTitle";
  boardTitle.value = selectedTicket.title;
  boardTitle.textContent = selectedTicket.title;

  let prioritySelection = document.createElement("select");
  let priorityOptions = document.createElement("option");
  priorityOptions.classList.add("bg-[#2A2A2D]", "rounded-md");

  priorityOptions.textContent = selectedTicket.priority;
  priorityOptions.value = selectedTicket.priority;

  prioritySelection.append(priorityOptions);
  boardSpn.append(ticketId, boardTitle, prioritySelection);
  ticketWrapper.append(boardSpn);
}

export function titleValidator() {
  let msg = document.querySelector(".msg");
  let titleValue = titleInpt.value;
  localStorage.setItem("ticketTitle", titleValue);
  try {
    msg.textContent = "";
    titleInpt.style.outline = "";
    setRequired(titleInpt, true);
    SetMaxLength(titleInpt, 100);
    if (titleValue.trim() == ``) {
      throw new Error(`ticket title is a must`);
    }
    if (!SetLetters(titleValue)) {
      throw new Error(
        `Invalid title, Only Letters are valid`,
        (titleInpt.style.outline = "solid 1px red"),
      );
    }
    return true;
  } catch (error) {
    msg.textContent = error.message;
    return false;
  }
}

export function descriptionValidator() {
  let msg = document.querySelector(".msg");
  let descriptionValue = descriptionInpt.value;
  localStorage.setItem("ticketTitle", descriptionValue);
  try {
    msg.textContent = "";
    descriptionInpt.style.outline = "";
    setRequired(descriptionInpt, false);
    SetMaxLength(descriptionInpt, 500);
    // if (descriptionValue.trim() == ``) { throw new Error(``) }
    if (!SetDescription(descriptionValue)) {
      throw new Error(
        `Only Letters and Numbers Are Valid`,
        (descriptionInpt.style.outline = "solid 1px red"),
      );
    }
    return true;
  } catch (error) {
    msg.textContent = error.message;
    return false;
  }
}

export let ticketModal = document.getElementById("ticketModal");
export let creatCardForm = document.getElementById("creatCardForm");

export let titleInpt = document.getElementById("titleInpt");
export let descriptionInpt = document.getElementById("descriptionInpt");

let statusSelection = document.getElementById("statusSelection");
let prioritySelection = document.getElementById("prioritySelection");

export function submitForm(event) {
  event.preventDefault();
  if (!titleValidator()) {
    return false;
  }
  if (!descriptionValidator()) {
    return false;
  }
  let newTicket = {
    id: crypto.randomUUID,
    tags: [
      "design",
      "ui",
      "outillage",
      "front",
      "formulaire",
      "api",
      "tests",
      "git",
    ],
    title: titleInpt.value,
    description: descriptionInpt.value,
    status: statusSelection.value,
    priority: prioritySelection.value,
  };

  if (!cardsDb.includes(newTicket)) {
    cardsDb.unshift(newTicket);
  }

  ticketModal.style.display = "none";
  creatCardForm.reset();
  displayBacklog();
}
export const editeCardForm = document.getElementById('editeCardForm');
// to update data
export async function updateForm(event) {

    event.preventDefault();

    const formData = new FormData(editeCardForm);
    // FOR SEANDINGcardId and cardData to the API
    const cardData = Object.fromEntries(formData);
    const cardId = cardData.id;
    //accepts two params cardId id in api and cardData as  requist Body
    await updateData(cardId, cardData)
    updateModal.style.display = "none";
}
// to retrive that from cards
export function fillUpdateForm(ticket) {
    editeCardForm.querySelector('[name="id"]').value = ticket.id;
    editeCardForm.querySelector('[name="title"]').value = ticket.title;
    editeCardForm.querySelector('[name="description"]').value = ticket.description;
    editeCardForm.querySelector('[name="status"]').value = ticket.status;
    editeCardForm.querySelector('[name="priority"]').value = ticket.priority;

    updateModal.style.display = "flex";
}
export let uiFilter = document.getElementById("uiFilter");
export let filterSpn = document.getElementById("filterSpn");

export function openUiFilter() {
  let prioritySelect = document.getElementById("PriorityFilter");
  prioritySelect.classList.add("bg-[#2A2A2D]", "rounded-md");

  let membersSelect = document.getElementById("membersFilter");
  membersSelect.classList.add("bg-[#2A2A2D]", "rounded-md");

  cardsDb.forEach((card) => {
    if (!ticketFilter.includes(card.priority)) {
      ticketFilter.push(card.priority);
      let priorityOptions = document.createElement("option");
      priorityOptions.style.color = "white";
      priorityOptions.textContent = card.priority;
      priorityOptions.value = card.priority;
      prioritySelect.append(priorityOptions);
    }
    if (!ticketFilter.includes(card.assignee)) {
      ticketFilter.push(card.assignee);
      let membersOptions = document.createElement("option");
      membersOptions.style.color = "white";
      membersOptions.textContent = card.assignee;
      membersOptions.value = card.assignee;
      membersSelect.append(membersOptions);
    }
  });
  // filterSpn.append(prioritySelect,membersSelect)
}


export const AiModal = document.getElementById("AiModal");
export const displayAiBtn = document.getElementById("displayAiBtn");
export const hideAiBtn = document.getElementById("hideAiBtn");

export const backlogLength = document.getElementById("backlogLength");
