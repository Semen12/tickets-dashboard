import { useState } from 'react';

import { CURRENT_USER_ID, groupTicketsByDate, TicketTable, useTicketsRepository } from '@/entities';
import { CreateTicketModal, type FilterTab, TicketFilters } from '@/features';
import { Box, useDisclosure, VStack, Text } from '@chakra-ui/react';
import { TicketCard } from '@/entities/ticket/ui/TicketCard/TicketCard';


//родитель для страницы заявок, связывает ленту заявок и фильтры 
export const TicketsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const { open, onOpen, onClose } = useDisclosure();
  const { tickets, refetch } = useTicketsRepository();



  const onSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const onTabChange = (status: FilterTab) => {
    setActiveTab(status);
  };

  const filteredTickets = tickets.filter((ticket) => {
    return (
      (ticket.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (activeTab == 'my'
        ? ticket.userId == CURRENT_USER_ID
        : activeTab == 'all'
          ? true
          : ticket.status == activeTab)
    );
  });
const groupedTickets = groupTicketsByDate(filteredTickets);


  if (!tickets) return <Box>Loading...</Box>;

  return (
    <>
      <TicketFilters
        activeTab={activeTab}
        onTabChange={onTabChange}
        onOpenCreateModal={onOpen}
        onSearchChange={onSearchChange}
        searchQuery={searchQuery}
      />

      {/* ДЕСКТОП: ТАБЛИЦА */}
      <Box display={{ base: 'none', md: 'unset' }}>
        <TicketTable dataTable={filteredTickets} />
      </Box>

      {/* МОБИЛКА: ЛЕНТА КАРТОЧЕК */}
      <Box display={{ base: 'block', md: 'none' }} pb="80px"> 
        
        {filteredTickets.length === 0 ? (
          //  "Пусто"
          <Box textAlign="center" py={10} color="gray.500">
            Ничего не найдено
          </Box>
        ) : (
          <VStack gap={6} align="stretch">
            {groupedTickets.map((group) => (
              <Box key={group.title}>
                {/* Группа карточек */}
                <Text 
                  color="#1c1c1c" 
                  fontSize="14px" 
                  fontWeight="600" 
                  mb={3} 
                  textTransform="uppercase"
                  pl={1} 
                >
                  {group.title}
                </Text>

                {/* Список карточек в группе */}
                <VStack gap={3} align="stretch">
                  {group.items.map((ticket) => (
                    <TicketCard 
                      key={ticket.id} 
                      ticket={ticket} 
                      onClick={() =>console.log(ticket)}
                    />
                  ))}
                </VStack>
              </Box>
            ))}
          </VStack>
        )}
      </Box>

      <CreateTicketModal isOpen={open} onClose={onClose} onSuccess={refetch} />
    </>
  );
};
