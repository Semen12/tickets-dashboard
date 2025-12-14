import { CURRENT_USER_ID, TicketTable, useTicketsRepository, type Ticket } from '@/entities';
import { CreateTicketModal, TicketFilters, type FilterTab } from '@/features';
import { Box, useDisclosure } from '@chakra-ui/react';
import {  useState } from 'react';

export const TicketsPage = () => {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  
const { open, onOpen, onClose } = useDisclosure();
  const { tickets,refetch } = useTicketsRepository();


  const onSearchChange = (value: string) => {
    setSearchQuery(value);
  }

  const onTabChange = (status: FilterTab) => {
    setActiveTab(status);
  }


  const filteredTickets = tickets.filter((ticket)=>{
    return  (ticket.number.toLowerCase().includes(searchQuery.toLowerCase()) || ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ) && (activeTab=='my'?ticket.userId == CURRENT_USER_ID : activeTab == 'all' ? true : ticket.status == activeTab )
  })


  if (!tickets) return <Box>Loading...</Box>;

  return (
    <>
      <TicketFilters activeTab={activeTab} onTabChange={onTabChange} onOpenCreateModal={onOpen} onSearchChange={onSearchChange} searchQuery={searchQuery} />
      <TicketTable dataTable={filteredTickets} />
      <CreateTicketModal isOpen={open} onClose={onClose} onSuccess={refetch} />
    </>
  );
};
