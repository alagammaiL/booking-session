import { bookProps } from "../bookcontext";
import Button from "../UI/Button";
type sessionItemprops = {
  session: bookProps;
};
export default function SessionItem({ session }: sessionItemprops) {
  return (
    <article className="session-item">
      <img src={session.image} alt={session.title} />
      <div className="session-data">
        <div>
          <h3>{session.title}</h3>
          <p>{session.summary}</p>
        </div>
        <p className="actions">
          <Button to={session.id}>Learn More</Button>
        </p>
      </div>
    </article>
  );
}
