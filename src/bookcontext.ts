import { createContext } from "react";
export type bookProps = {
  id: string;
  title: string;
  summary: string;
  description: string;
  duration: number;
  date: string;
  image: string;
};
export type bookContextProps = {
  allSession: bookProps[];
  bookSession: (session: bookProps) => void;
  cancelSession: (sessionId: string) => void;
};
export const bookContext = createContext<bookContextProps | null>(null);
