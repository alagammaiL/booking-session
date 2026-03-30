import { useParams } from "react-router-dom";
import { useState } from "react";
import { SESSIONS } from "../dummy-sessions.ts";
import Button from "../UI/Button.tsx";
import BookSession from "../Compoenents/BookSession.tsx";
export default function SessionPage() {
  const params = useParams<{ id: string }>();

  const sessionId = params.id;
  const loadedSession = SESSIONS.find((session) => session.id === sessionId);
  const [isBookSession, setBookSession] = useState<boolean>(false);
  function handleOpenBookingSession() {
    setBookSession(true);
  }
  function handleCloseBookingSession() {
    setBookSession(false);
  }
  if (!loadedSession) {
    return (
      <main id="session-page">
        <p>No session found!</p>
      </main>
    );
  }

  return (
    <main id="session-page">
      {isBookSession && (
        <BookSession
          handleCloseModal={handleCloseBookingSession}
          session={loadedSession}
        />
      )}
      <article>
        <header>
          <img src={loadedSession.image} alt={loadedSession.title} />
          <div>
            <h2>{loadedSession.title}</h2>
            <time dateTime={new Date(loadedSession.date).toISOString()}>
              {new Date(loadedSession.date).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </time>
            <p>
              <Button onClick={handleOpenBookingSession}>Book session</Button>
            </p>
          </div>
        </header>
        <p id="content">{loadedSession.description}</p>
      </article>
    </main>
  );
}
