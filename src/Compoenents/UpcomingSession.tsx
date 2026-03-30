import { bookProps } from "../bookcontext";
import Button from "../UI/Button";
import { useContextHook } from "../BookContextProvider";
type UpcomingSessionProps = {
  session: bookProps;
};
export default function UpcomingSession({ session }: UpcomingSessionProps) {
  const { cancelSession } = useContextHook();
  return (
    <article className="upcoming-session">
      <div>
        <h3>{session.title}</h3>
        <p>{session.summary}</p>
        <time dateTime={new Date(session.date).toISOString()}>
          {new Date(session.date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <p className="actions">
        <Button textOnly onClick={() => cancelSession(session.id)}>
          Cancel
        </Button>
      </p>
    </article>
  );
}
