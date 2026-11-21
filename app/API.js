
import axios from 'axios';
// import { displayCards} from './UI.js'
import { openUiFilter, submitForm } from './UI.js'
// import { todoSelection, inProgressSelection, doneSelection} from './UI.js'
import { creatCardForm } from './UI.js'

import axiosRetry from "https://cdn.jsdelivr.net/npm/axios-retry@4.5.0/+esm"

export let cardsDb = []
const url = "https://flowboard-api-virid.vercel.app/cards"


axiosRetry(axios, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return axiosRetry.isNetworkOrIdempotentRequestError(error);
  }
})

export let resetAPIbtn = document.createElement('button')

resetAPIbtn.textContent = "Reset API"
resetAPIbtn.classList.add("h-10", "bg-[#39393D]", "p-2", "rounded-md","w-30", "border", "border-white/75")

let resetWrapper = document.getElementById('resetWrapper')
export let refreshBtn = document.getElementById('refreshBtn')
let resError = document.getElementById('resError');

resetWrapper.insertBefore(resetAPIbtn, resetWrapper.firstChild)

const options = {
  params: {
    password: '1234',
    url : 'https://flowboard-api-virid.vercel.app/cards',
  },
  headers: {
    'X-Workspace': 'public',
    'Content-Type': 'application/json'
  }
}


export async function getCards() {  
  try {
    const res = await axios.get(url)
    const ticket = await res.data
    cardsDb = ticket
    // displayCards('todo', todoSelection)
    // displayCards('in-progress', inProgressSelection)
    // displayCards('done', doneSelection)
    return cardsDb

  } catch (error) {
    resError.style.color = "#8E1B38";
    resError.textContent = `⦿ Get Error: ${error.message}`
    refreshBtn.style.display = "block"
    resetAPIbtn.style.display = "none"
  }
}

export async function UpdateCard(cardId, cardData) {
  try {
    const res = await axios.put(
      url+cardId,
      cardData,
      options
    );

    console.log("Updated:", res.data)

    await getCards()

    return res.data

  } catch (error) {
    console.error("Update Error:", error.message)
  }
}



export async function deleteCard(cardId) {
  try {
    const res = await axios.delete(
      url+cardId,
      options
    )

    console.log("Deleted:", res.data)

    await getCards()

    return res.data

  } catch (error) {
    console.error("Delete Error:", error.message)
  }
}


export async function resetAPI() {
const options = {
  method: 'POST',
  url: 'https://flowboard-api-virid.vercel.app/reset',
  headers: {
    'X-Workspace': 'public'
  }
}

try {
  const { data } = await axios.request(options)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}