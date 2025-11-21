import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js" 
import {schedulesDay} from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

//Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual
selectedDate.value = inputToday

//Define a data minima como sendo a atual
selectedDate.min = inputToday

form.onsubmit = async (event) =>{
    //Previne que o navegador recarregue
    event.preventDefault()   


    try {
        //recuperando nome do cliente
        const name = clientName.value.trim()
        if(!name){
            return alert("Informe o nome do cliente!")
        }
        
        //recupera o horario selecionado
        const hourSelected = document.querySelector(".hour-selected")
        if(!hourSelected){
            return alert("Selecione o horario!")
        } 

        //recuperar somente a hora
        const [hour] = hourSelected.innerText.split(":")
        console.log(hour)

        //Insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour")
        console.log(when)

        //Gera um ID
        const id = String(Date.now())


        //Faz o agendamento
        await scheduleNew({
            id,
            name,
            when,
        })

        //Recarregar os agendamentos
        await schedulesDay()
        //Limpa o input de nome do cliente
        clientName.value = ""
    } catch (error) {
        alert("Não foi possível realizar o agendamento")
        console.log(error)
    }
}