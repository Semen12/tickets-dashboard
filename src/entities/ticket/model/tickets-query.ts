import { MOCK_TICKETS } from "../lib/mocks"
import type { CreateTicketPayload, Ticket, } from "./types"

export const useTicketsRepository = ()=>{
    const getTicketsFromStorage = () => {
        if(!localStorage.getItem('tickets')){
            localStorage.setItem('tickets', JSON.stringify(MOCK_TICKETS))
        }
        return JSON.parse(localStorage.getItem('tickets') || '[]')
    }

    const setTicketsToStorage = (ticket?:CreateTicketPayload) => {
        if(!ticket) return
        const tickets = getTicketsFromStorage()
        tickets.push(ticket)
        localStorage.setItem('tickets', JSON.stringify(tickets))
        return {
            status: 'success',
            message: 'Заявка успешно создана'
        }
      
    }

   
    return {
        tickets: getTicketsFromStorage() as Ticket[],
        setTicketsToStorage,
    }
    
}