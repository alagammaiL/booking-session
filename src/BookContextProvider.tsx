import { ReactNode } from "react";
import { bookContext, bookContextProps } from "./bookcontext";
import { bookProps } from "./bookcontext";
import { useReducer } from "react";
import { useContext } from "react";
type bookContextproviderprops = {
  children: ReactNode;
};
type bookSessionAction = {
  type: "booksession";
  payload: bookProps;
};
type cancelSessionAction = {
  type: "cancelsession";
  id: string;
};
export function useContextHook() {
  const ctx = useContext(bookContext);
  if (!ctx) {
    throw new Error("context not found");
  }
  return ctx;
}
function reducerFn(
  state: bookProps[],
  action: bookSessionAction | cancelSessionAction,
): bookProps[] {
  switch (action.type) {
    case "booksession":
      return [...state, action.payload];
    case "cancelsession": {
      const filteredSession = state.filter((item) => item.id !== action.id);
      return [...filteredSession];
    }
    default:
      return state;
  }
}
export default function BookContextProvider({
  children,
}: bookContextproviderprops) {
  const [sessionVal, dispatchSession] = useReducer(reducerFn, []);
  function bookSession(session: bookProps) {
    dispatchSession({
      type: "booksession",
      payload: session,
    });
  }
  function cancelSession(sessionId: string) {
    dispatchSession({
      type: "cancelsession",
      id: sessionId,
    });
  }

  const ctxValue: bookContextProps = {
    allSession: sessionVal,
    bookSession: bookSession,
    cancelSession: cancelSession,
  };
  return (
    <bookContext.Provider value={ctxValue}>{children}</bookContext.Provider>
  );
}
