import type { SystemStyleObject } from "@chakra-ui/react";

//стили для заголовка таблицы
 export  const headerStyle:SystemStyleObject = {
    fontFamily: 'var(--font-family)',
    fontWeight: 400,
    fontSize: '14px',
    color: '#1c1c1c',
    letterSpacing: '-0.01em',
    textTransform: 'none',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  };

//стили для ячейки таблицы
 export const cellStyle:SystemStyleObject = {
    fontFamily: 'var(--font-family)',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '171%',
    color: '#1c1c1c',
  };

//стили для бейджа таблицы
  export const badgeStyle:SystemStyleObject = {
    borderRadius: '4px',
    paddingBottom: '0px',
    paddingLeft: '3px',
    paddingRight: '3px',
    paddingTop: '0px',
    width: '32px',
    height: '20px',

    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    fontSize: '12px',
    lineHeight: '200%',
    letterSpacing: '0.08em',
    color: '#1c1c1c',
  };