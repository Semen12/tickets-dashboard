import { useCallback, useEffect, useState } from "react";
import { MOCK_TICKETS } from "../lib/mocks"
import type { Ticket, } from "./types"

export const useTicketsRepository = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  
  const fetchTickets = useCallback(() => {
    const stored = localStorage.getItem('tickets');
    if (!stored) {
      localStorage.setItem('tickets', JSON.stringify(MOCK_TICKETS));
      setTickets(MOCK_TICKETS);
    } else {
      setTickets(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const setTicketsToStorage = (ticket: Ticket) => {
    const currentTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    currentTickets.unshift(ticket); // Добавляем в начало
    localStorage.setItem('tickets', JSON.stringify(currentTickets));
    
  };

  return {
    tickets,
    setTicketsToStorage,
    refetch: fetchTickets, 
  };
};