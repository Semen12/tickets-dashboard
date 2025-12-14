import { LuChevronDown } from 'react-icons/lu';
// Проверь импорты под v3
import { NavLink, NavLink as RouterLink, useLocation } from 'react-router-dom';

import { LogOutIcon, UserIcon } from '@/shared';
import {
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Link,
  Menu,
  MenuItem,
  Portal,
  Text,
} from '@chakra-ui/react';

export const Header = () => {
  const location = useLocation();
  const isDictionaryActive = location.pathname.startsWith('/dictionary');
  const getPageTitle = () => {
    if (location.pathname.startsWith('/reports')) return 'Отчёты';
    if (location.pathname.startsWith('/dictionary/pharmacies')) return 'Аптеки';
    if (location.pathname.startsWith('/dictionary/categories')) return 'Категории';
    return 'Заявки';
  };

  return (
    <Container as={'header'} borderBottom="1px solid #d9e1ec" maxW={'100%'}>
      <Container
        as="nav"
        maxW="1920px"
        py="10px"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        {/* LEFT NAV */}
        <Flex gap="24px" alignItems="center" display={{ base: 'none', md: 'flex' }}>
          {/* -------------------- NAV ITEM -------------------- */}
          <Link
            as={NavLink}
            to="/tickets"
            fontFamily={'var(--font-family)'}
            fontWeight={400}
            fontSize={'16px'}
            lineHeight={'150%'}
            color={'#b0b0b0'}
            aria-current="page"
            _currentPage={{ color: '#1c1c1c', border: 'none' }}
            _focus={{ outline: 'none', boxShadow: 'none' }}
            _focusVisible={{ outline: 'none', boxShadow: 'none' }}
          >
            Заявки
          </Link>

          <Link
            as={NavLink}
            to="/reports"
            fontFamily={'var(--font-family)'}
            fontWeight={400}
            fontSize={'16px'}
            lineHeight={'150%'}
            color={'#b0b0b0'}
            aria-current="page"
            _currentPage={{ color: '#1c1c1c', border: 'none' }}
            _focus={{ outline: 'none', boxShadow: 'none' }}
            _focusVisible={{ outline: 'none', boxShadow: 'none' }}
          >
            Отчёты
          </Link>

          {/* -------------------- MENU -------------------- */}
          <Menu.Root>
            <Menu.Trigger asChild>
              <Link
                as={NavLink}
                display="flex"
                alignItems="center"
                gap="4px"
                fontFamily={'var(--font-family)'}
                fontWeight={400}
                fontSize={'16px'}
                lineHeight={'150%'}
                color={'#b0b0b0'}
                aria-current={isDictionaryActive ? 'page' : false}
                _currentPage={{ color: '#1c1c1c', border: 'none' }}
                _focus={{ outline: 'none', boxShadow: 'none' }}
                _focusVisible={{ outline: 'none', boxShadow: 'none' }}
                css={{
                  '&[data-state=open] svg': {
                    transform: 'rotate(180deg)',
                  },
                }}
              >
                Справочники <LuChevronDown style={{ transition: 'transform 0.2s ease' }} />
              </Link>
            </Menu.Trigger>

            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <MenuItem value="pharmacies" asChild>
                    {/* Используем обычный Link, так как подсветка внутри списка не критична */}
                    <Link as={NavLink} to="/dictionary/pharmacies">
                      Аптеки
                    </Link>
                  </MenuItem>

                  <MenuItem value="categories" asChild>
                    <Link as={NavLink} to="/dictionary/categories">
                      Категории
                    </Link>
                  </MenuItem>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
        </Flex>

        {/* 2. MOBILE NAV (Виден на мобильных 'base: flex', скрыт на 'md: none') */}
        {/* Это реализует вид как на скриншоте image_28dcbd.png */}
        <Flex display={{ base: 'flex', md: 'none' }} alignItems="center">
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button
                variant="plain"
                p={0}
                fontSize="20px"
                fontWeight="600"
                color="#1c1c1c"
                display="flex"
                lineHeight="120%"
                gap="4px"
                _active={{ bg: 'transparent', border: 'none' }}
                _hover={{ bg: 'transparent', border: 'none' }}
                _focus={{ outline: 'none', boxShadow: 'none' }}
                _focusVisible={{ outline: 'none', boxShadow: 'none' }}
                css={{
                  '&[data-state=open] svg': {
                    transform: 'rotate(180deg)',
                  },
                }}
                alignItems="center"
                letterSpacing="-0.01em"
              >
                {getPageTitle()} <LuChevronDown style={{ transition: 'transform 0.2s ease' }} />
              </Button>
            </Menu.Trigger>

            {/* В мобильном меню показываем ВСЕ ссылки */}
            <Portal  >
              <Menu.Positioner>
                <Menu.Content width={'100%'}>
                  <Menu.Item asChild value="tickets" fontSize="18px">
                    <RouterLink to="/tickets">Заявки</RouterLink>
                  </Menu.Item>
                  <Menu.Item asChild value="reports" fontSize="18px">
                    <RouterLink to="/reports">Отчёты</RouterLink>
                  </Menu.Item>
                  <Box px={2} fontSize="18px">
                    <Text>Справочники</Text>
                  </Box>

                  {/* Показываем подпункты сразу */}
                  <MenuItem value="pharmacies" asChild px={4} fontSize={16}>
                    <RouterLink to="/dictionary/pharmacies">Аптеки</RouterLink>
                  </MenuItem>

                  <MenuItem value="categories" asChild px={4} fontSize={16}>
                    <RouterLink to="/dictionary/categories">Категории</RouterLink>
                  </MenuItem>

                  <MenuItem value="logout" color="red.500" fontSize="18px" mt={5}>
                    <LogOutIcon /> Выйти
                  </MenuItem>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
        </Flex>

        {/* правая сторона */}
        <Flex alignItems="center" gap="16px">
          <Flex position="relative">
            <Avatar.Root>
              <Avatar.Fallback name="Segun Adebayo" />
              <Avatar.Image src={UserIcon}></Avatar.Image>
            </Avatar.Root>
            <Badge
              position="absolute"
              top="26px"
              right="-6px"
              backgroundColor={'red'}
              borderRadius="full"
              color={'#f1f1f1;'}
            >
              2
            </Badge>
          </Flex>

          <Button
            display={{ base: 'none', md: 'flex' }}
            fontSize="16px"
            fontWeight="400"
            variant="ghost"
            onClick={() => (window.location.href = '/')}
            color={'#1c1c1c'}
            backgroundColor={'#f1f1f1'}
            borderRadius={'4px'}
            border={' 1px solid #d9e1ec'}
            _hover={{ backgroundColor: 'ghostwhite' }}
          >
            <LogOutIcon /> Выйти
          </Button>
        </Flex>
      </Container>
    </Container>
  );
};
