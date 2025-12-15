import { LuFile, LuFileText } from 'react-icons/lu';

// Для показа фото
import { IconPDF } from '@/shared';
import { Box, Icon, Image } from '@chakra-ui/react';
import type React from 'react';

interface FilePreviewProps {
  file: File;
  size?: 'sm' | 'lg'; // 'sm' - 24px, 'lg' - 60x40px
}

// мини компонент котрый возращает разметку в виде конки файла 
export const FilePreviewIcon = ({ file, size = 'sm' }: FilePreviewProps) => {
  
  const isLarge = size === 'lg';
  
  // Размеры контейнера иконки
  const boxWidth = isLarge ? "60px" : "24px";
  const boxHeight = isLarge ? "40px" : "24px";
  const iconSize = isLarge ? 24 : 16; // Размер самой SVG внутри

  if (file.type.startsWith('image/')) {
    return (
      <Image
        src={URL.createObjectURL(file)}
        alt={file.name}
        w={boxWidth}
        h={boxHeight}
        objectFit="cover"
        borderRadius={isLarge ? "2px" : "md"} // На мобиле радиус меньше
      />
    );
  }

  // Общий стиль для документов (PDF, Word и др.)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderDocIcon = (icon: React.ElementType | string, colorProps:any) => (
    <Box
      w={boxWidth}
      h={boxHeight}
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius={isLarge ? "2px" : "md"}
      {...colorProps}
    >
      <Icon as={icon} width={`${iconSize}px`} height={`${iconSize}px`} />
    </Box>
  );

  if (file.type === 'application/pdf') {
    return renderDocIcon(IconPDF, { 
       bg: "white", 
       border: "1px solid #c71212" 
    });
  }

  if (file.type.includes('word') || file.type.includes('document')) {
    return renderDocIcon(LuFileText, { 
       color: "blue.500", 
       bg: "blue.50" 
    });
  }

  return renderDocIcon(LuFile, { 
     color: "gray.500", 
     bg: "gray.100" 
  });
};
