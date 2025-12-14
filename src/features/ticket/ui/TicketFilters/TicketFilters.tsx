import { useState } from 'react';
import { LuPlus, LuSearch, LuX } from 'react-icons/lu';

import { TicketStatus } from '@/entities';
import { FilterIcon, PdfIcon } from '@/shared';
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  IconButton,
  Input,
  InputGroup,
  Span,
} from '@chakra-ui/react';

import { FILTER_OPTS } from '../../model/constants';

export type FilterTab = TicketStatus | 'all' | 'my';

//управляемый компонент фильтров
interface TicketFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeTab: FilterTab;
  onTabChange: (status: FilterTab) => void;
  onOpenCreateModal: (value: boolean) => void;
}

export const TicketFilters = ({
  activeTab,
  onTabChange,
  onOpenCreateModal,
  onSearchChange,
  searchQuery,
}: TicketFiltersProps) => {
  const myTickets = activeTab === 'my';
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <Box width="100%" overflowX="auto">
      <Box mb={21} maxW="1920px" borderBottom={'1px solid #d9e1ec'}>
        <Flex
          justify="space-between"
          align="center"
          mb={4}
          gap={4}
          display={{ base: 'none', md: 'flex' }}
        >
          {/* Поиск */}
          <InputGroup maxW="100%" startElement={<Icon as={LuSearch} color="gray.400" />}>
            <Input
              placeholder="Поиск по номеру или теме заявки"
              bg="white"
              fontSize={'16px'}
              fontWeight={400}
              lineHeight={150}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </InputGroup>

          {/* Кнопки справа */}
          <HStack gap={13}>
            <Button
              variant="outline"
              bg="#f1f1f1"
              _hover={{ bg: 'blackAlpha.600' }}
              fontWeight={400}
              fontSize={16}
              lineHeight={'150%'}
            >
              <PdfIcon /> Экспорт
            </Button>

            <Button
              colorScheme="blackAlpha"
              bg="#1c1c1c"
              color="white"
              _hover={{ bg: 'gray.400' }}
              onClick={() => onOpenCreateModal(true)}
              fontWeight={400}
              fontSize={16}
              lineHeight={'150%'}
            >
              <LuPlus /> Создать новую заявку
            </Button>
          </HStack>
        </Flex>

        {/* Табы фильтрации */}
        <Flex gap={2} overflowX="auto" pb={2} flexDirection={{ base: 'row-reverse', md: 'row' }}>
          {FILTER_OPTS.map((opt) => {
            const isActive = activeTab === opt.value;
            return (
              <Button
                key={opt.label}
                size="sm"
                variant="solid"
                borderRadius="4px"
                paddingBlock="8px"
                paddingInline="17px"
                fontWeight="400"
                fontSize="16px"
                lineHeight="150%"
                bg={isActive ? '#1c1c1c' : 'gray.100'}
                color={isActive ? 'white' : 'gray.600'}
                _hover={{
                  bg: isActive ? 'gray.800' : 'gray.200',
                }}
                onClick={() => onTabChange(opt.value)}
              >
                {opt.label}
              </Button>
            );
          })}

          <Button
            position={'relative'}
            size="sm"
            variant="solid"
            borderRadius="4px"
            paddingBlock="8px"
            paddingInline={{ base: '10px', md: '17px' }}
            marginLeft={{ base: '', md: '20px' }}
            marginRight={{ base: '20px', md: '' }}
            _before={{
              base: {
                 content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                left: '140%',
                transform: 'translateX(-100%)',
                width: '1px',
                height: '32px',
                backgroundColor: '#d9e1ec',
              },
              md: {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                left: '-6%',
                transform: 'translateX(-100%)',
                width: '1px',
                height: '32px',
                backgroundColor: '#d9e1ec',
              },
            }}
            fontWeight="400"
            fontSize="16px"
            lineHeight="150%"
            bg={myTickets ? '#1c1c1c' : 'gray.100'}
            color={myTickets ? 'white' : 'gray.600'}
            _hover={{
              bg: myTickets ? 'gray.800' : 'gray.200',
            }}
            onClick={() => onTabChange('my')}
          >
            <FilterIcon /> <Span display={{ base: 'none', md: 'block' }}>Показать только мои </Span>
          </Button>
        </Flex>
      </Box>
      {/* === МОБИЛЬНЫЙ ПОДВАЛ === */}
      <Box
        position="fixed"
        bottom="5"
        left="0"
        right="0"
        bg="transparent"
        p={4}
        zIndex={100} // Чтобы быть поверх таблицы
        display={{ base: 'flex', md: 'none' }} // Показываем только на мобильном
        flexDirection={'column'}
        alignItems={'flex-end'}
      >
        <Flex gap={3} flexDirection={'column'}>
          {/* ЛОГИКА: Или показываем поиск (если открыт), или кнопки */}
          {isMobileSearchOpen ? (
            // === ВАРИАНТ 1: АКТИВНЫЙ ПОИСК ===
            <Flex
              w="100%"
              gap={2}
              bg={'white'}
              p={3}
              border={'3px solid #000'}
              borderRadius={'2xl'}
            >
              <InputGroup flex={1} startElement={<Icon as={LuSearch} color="gray.400" />}>
                <Input
                  autoFocus
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  bg="gray.50"
                />
              </InputGroup>
              <IconButton
                aria-label="Закрыть поиск"
                variant="ghost"
                onClick={() => {
                  setIsMobileSearchOpen(false);
                  onSearchChange(''); // Очистить поиск при закрытии (опционально)
                }}
              >
                <Icon as={LuX} />
              </IconButton>
            </Flex>
          ) : (
            // === ВАРИАНТ 2: КНОПКИ (По умолчанию) ===
            <Flex gap={2} flexDirection={'column'} alignItems={'flex-end'}>
              <Button
                flex={0} // Растягиваем кнопку
                variant="outline"
                border={'3px solid #000'}
                bg={'white'}
                p={3}
                onClick={() => setIsMobileSearchOpen(true)} // Открываем поиск
                fontWeight={400}
              >
                <Icon as={LuSearch} /> Поиск
              </Button>

              <Button
                flex={2} // Эта кнопка будет в 2 раза шире поиска
                colorScheme="blackAlpha"
                bg="#1c1c1c"
                color="white"
                p={3}
                onClick={() => onOpenCreateModal(true)}
                fontWeight={400}
              >
                <Icon as={LuPlus} /> Создать новую заявку
              </Button>
            </Flex>
          )}
        </Flex>
      </Box>
    </Box>
  );
};
