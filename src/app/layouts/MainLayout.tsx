import { Outlet } from 'react-router-dom';

import { Header } from '@/widgets';
import { Box, Container } from '@chakra-ui/react';

// Оберткка для роутинга
export const MainLayout = () => {
  return (
   
    <Box minH="100vh" bg="gray.50" display="flex" flexDirection="column">
      <Header />
      <Container maxW="1920px" flex="1" py={6}>
        <Box as={'main'}>
          <Outlet />
        </Box>
      </Container>
    </Box>
  );
};
