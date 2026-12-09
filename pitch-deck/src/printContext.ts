import { createContext, useContext } from 'react';

/** True inside the hidden print copy of the deck (used for the PDF). */
export const PrintContext = createContext(false);
export const useIsPrint = () => useContext(PrintContext);
