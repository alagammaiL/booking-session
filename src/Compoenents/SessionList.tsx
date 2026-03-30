import { bookProps } from "../bookcontext";
import SessionItem from "./SessionItem";
type sessionListProps = {
  sessions: bookProps[];
};
export default function SessionList({ sessions }: sessionListProps) {
  return (
    <ul id="sessions-list">
      {sessions.map((item) => {
        return (
          <li key={item.id}>
            <SessionItem key={item.id} session={item} />
          </li>
        );
      })}
    </ul>
  );
}
