import { Outlet } from "react-router-dom";
import BookContextProvider from "../BookContextProvider";
import MainHeader from "../Compoenents/Mainheader";
export default function Root() {
  return (
    <BookContextProvider>
      {/* Todo: Add Header */}
      <MainHeader />
      <Outlet />
    </BookContextProvider>
  );
}
