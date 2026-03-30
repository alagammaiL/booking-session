import { NavLink } from "react-router-dom";
import Button from "../UI/Button";
import { useState } from "react";
import UpcomingSessions from "./UpcomingSessions";
export default function MainHeader() {
  const [showSession, setShowsession] = useState<boolean>(false);
  function openSession() {
    setShowsession(true);
  }
  function closeSession() {
    setShowsession(false);
  }
  return (
    <>
      {showSession && <UpcomingSessions handleClose={closeSession} />}
      <header id="main-header">
        <h1>ReactMentoring</h1>
        <nav>
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active" : "")}
                end
              >
                Our Mission
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/sessions"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Browse Sessions
              </NavLink>
            </li>
            <li>
              <Button onClick={openSession}>Upcoming Sessions</Button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
