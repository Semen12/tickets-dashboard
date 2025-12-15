import { LuPlus, LuX } from 'react-icons/lu';

import { Box, Button, HStack, Icon, Text, VStack } from '@chakra-ui/react';

import { FilePreviewIcon } from './FilePreviewIcon';

interface FilesViewProps {
  uploadedFiles: File[];
  removeFile: (index: number) => void;
  open: () => void;
}
//экран просмотра файлов и добавления их
export const FilesView = ({ uploadedFiles, removeFile, open }: FilesViewProps) => {
  return (
    <VStack
      minH="100%"
      justify="space-between"
      align="stretch"
      display={'flex'}
      flexDirection={'column'}
    >
      <VStack gap={2} w="100%" align="stretch" overflowY="auto" flex={1}>
        {uploadedFiles.map((file, index) => (
          <HStack
            key={index}
            bg="#f1f1f1"
            h="60px"
            w="100%"
            px="10px"
            borderRadius="4px"
            justify="space-between"
            align="center"
          >
            <HStack gap={3} overflow="hidden" flex={1}>
              <FilePreviewIcon file={file} size="lg" />

              <Box overflow="hidden" flex={1}>
                <Text fontSize="12px" truncate color="#1c1c1c" opacity={0.5} textAlign="left">
                  {file.name}
                </Text>
              </Box>
            </HStack>

            <Icon
              as={LuX}
              cursor="pointer"
              color="gray.400"
              boxSize={5}
              onClick={() => removeFile(index)}
            />
          </HStack>
        ))}
      </VStack>

      <Box pt={4} w="100%">
        <Button
          w="90%"
          h="50px"
          bg="#1c1c1c"
          color="white"
          fontWeight="400"
          fontSize="16px"
          _hover={{ bg: 'gray.700' }}
          _active={{ bg: 'gray.800' }}
          onClick={open}
          position={'absolute'}
          bottom={'5%'}
          left={'50%'}
          transform={'translate(-50%,50%)'}
        >
          <HStack gap={2}>
            <Icon as={LuPlus} />
            <Text>Прикрепить файлы</Text>
          </HStack>
        </Button>
      </Box>
    </VStack>
  );
};
