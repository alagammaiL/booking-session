import { SyntheticEvent, useEffect, useRef } from "react";
import { OpenModalProps } from "../UI/Modal";
import Modal from "../UI/Modal";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { bookProps } from "../bookcontext";
import { useContextHook } from "../BookContextProvider";
type BookSessionProps = {
  handleCloseModal: () => void;
  session: bookProps;
};
export default function BookSession({
  handleCloseModal,
  session,
}: BookSessionProps) {
  const modalRef = useRef<OpenModalProps>(null);
  const { bookSession } = useContextHook();
  useEffect(() => {
    modalRef.current?.open();
  }, []);
  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const fd = Object.fromEntries(formdata.entries());
    console.log(fd);
    bookSession(session);
    e.currentTarget?.reset();
    handleCloseModal();
  }

  return (
    <Modal ref={modalRef} handleClose={handleCloseModal}>
      <h2>Book Session</h2>
      <form onSubmit={handleSubmit}>
        <Input type="text" label={"Your name"} name="your_name" />
        <Input type="email" label="Your Email" name="your_email" />
        <p className="actions">
          <Button onClick={handleCloseModal} textOnly>
            Cancel
          </Button>
          <Button type="submit">Book Session</Button>
        </p>
      </form>
    </Modal>
  );
}
