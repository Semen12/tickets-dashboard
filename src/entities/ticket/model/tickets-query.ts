import { useCallback, useEffect, useState } from "react";
import { MOCK_TICKETS } from "../lib/mocks"
import type { Ticket, } from "./types"

// Хук-репозиторий для работы с моковыми заявками в localStorage:
// инициализирует данные, выдаёт список, позволяет добавить заявку и перезагрузить из хранилища.
export const useTicketsRepository = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]); //состояние для хранения заявок

  
  const fetchTickets = useCallback(() => { //функция для получения заявок из localStorage
    const stored = localStorage.getItem('tickets');
    if (!stored) {
      localStorage.setItem('tickets', JSON.stringify(MOCK_TICKETS));
      setTickets(MOCK_TICKETS);
    } else {
      setTickets(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTickets(); 
  }, [fetchTickets]);

  const setTicketsToStorage = (ticket: Ticket) => {
    const currentTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    currentTickets.push(ticket); // Добавляем в конец
    localStorage.setItem('tickets', JSON.stringify(currentTickets));
   
  };

  return {
    tickets,
    setTicketsToStorage,
    refetch: fetchTickets, 
  };
};