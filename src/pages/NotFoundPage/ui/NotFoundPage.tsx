import { Box, Heading, Text, Button, VStack, Icon } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { LuFileWarning } from 'react-icons/lu'; // Или любую иконку ошибки

export const NotFoundPage = () => {
  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minH="100vh" 
      bg="gray.50"
      px={4}
    >
      <VStack gap={6} textAlign="center">
       
        <Icon as={LuFileWarning} boxSize="100px" color="gray.300" />
        
        <Box>
          <Heading as="h1" size="2xl" mb={2}>
            404
          </Heading>
          <Text fontSize="xl" color="gray.600">
            Страница не найдена
          </Text>
          <Text color="gray.500" mt={2}>
            Возможно, она была удалена или вы ошиблись в адресе.
          </Text>
        </Box>

      
        <Button 
          as={RouterLink} 
          to="/" 
          size="lg" 
          variant="solid"
        >
          Вернуться на главную
        </Button>
      </VStack>
    </Box>
  );
};