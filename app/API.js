
import axios from 'axios';
import {displayBacklog} from './UI.js'
// import { todoSelection, inProgressSelection, doneSelection} from './UI.js'
import { openUiFilter, submitForm } from './UI.js'
import { creatCardForm } from './UI.js'

import axiosRetry from "https://cdn.jsdelivr.net/npm/axios-retry@4.5.0/+esm"

export let cardsDb = []
/*console.log(cardsDb); NOTE: THIS WILL ALWAYS RUN AS EMPTY ARRAY? BECAUSE IT RUNS BEFORE THE PROMISE
BUT THE GOODE NEWS IS WE CAN MANIPULATE THROGHT IT THE DATA INSIDE THE API FUNCTIONS*/

axiosRetry(axios, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return axiosRetry.isNetworkOrIdempotentRequestError(error);
  }
})

export const resetAPIbtn = document.createElement('button')

resetAPIbtn.textContent = "Reset API"
resetAPIbtn.classList.add("h-10", "bg-[#39393D]", "p-2", "rounded-md","w-30", "border", "border-white/75")

let resetWrapper = document.getElementById('resetWrapper')
export let refreshBtn = document.getElementById('refreshBtn')
let resError = document.getElementById('resError');

resetWrapper.insertBefore(resetAPIbtn, resetWrapper.firstChild)


const URL = "https://flowboard-api-virid.vercel.app/cards"



export async function getData() {
  try {
    const { data } = await axios.get(URL)
    cardsDb = data
    console.log(cardsDb);
    displayBacklog()

    return cardsDb

  } catch (error) {
    resError.style.color = "#8E1B38";
    resError.textContent = `⦿ Get Error: ${error.message}`
    refreshBtn.style.display = "block"
    resetAPIbtn.style.display = "none"
  }
}


export let searchInput =  document.getElementById('searchInput')
export async function filterData(event) {
  let searchValue = event.target.value.trim()
  const searchOptions = {
      params: {
        title_like: searchValue
      },
      headers: {
        'X-Workspace': 'public'
      }
    }

  try {
    const { data } = await axios.get(URL, searchOptions)

    cardsDb = data
    displayBacklog()
    return cardsDb

  } catch (error) {
    console.error(error)
  }
}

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

//cardId for for cards in url
//cardData the  card object
export async function updateData(cardId, cardData) {
    try {
        const options = {
            headers: {
                'X-Workspace': 'public',
                'Content-Type': 'application/json'
            },
            params: {
                password: '1234'
            }
        };

        const { data } = await axios.put(
            `${URL}/${cardId}`,
            cardData, //Request body
            options //config
        )

        console.log("Updated:", data)
        await getData();

        return data;

    } catch (error) {
        console.error("Update Error:", error.message)
    }
}



export async function resetAPI() {

  const resetOptions = {
  method: 'POST',
  url: 'https://flowboard-api-virid.vercel.app/reset',
  headers: {
    'X-Workspace': 'public',
  },
  params:{
    password : "1234"
  }
}

try {
  const { data } = await axios.request(resetOptions)
    console.log(data)
  }
catch (error) {
    console.error(error)
    console.log(error.data);
    console.log(error.status);

  }
}