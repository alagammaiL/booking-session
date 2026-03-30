import { useContextHook } from "../BookContextProvider";
import Button from "../UI/Button";
import Modal from "../UI/Modal";
import { OpenModalProps } from "../UI/Modal";
import { useEffect, useRef } from "react";
import UpcomingSession from "./UpcomingSession";
type UpcomingSessionProps = {
  handleClose: () => void;
};
export default function UpcomingSessions({
  handleClose,
}: UpcomingSessionProps) {
  const { allSession } = useContextHook();
  const refModal = useRef<OpenModalProps>(null);
  useEffect(() => {
    refModal.current?.open();
  }, []);
  return (
    <Modal ref={refModal} handleClose={handleClose}>
      {allSession.length > 0 && (
        <>
          <ul>
            {allSession.map((eachSession) => {
              return (
                <li key={eachSession.id}>
                  <UpcomingSession session={eachSession} />
                </li>
              );
            })}
          </ul>
        </>
      )}
      {allSession.length === 0 && <p>No session found </p>}
      {
        <p className="actions">
          <Button onClick={handleClose}>Close</Button>
        </p>
      }
    </Modal>
  );
}
