import { forwardRef, ReactNode, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
type ModalProps = {
  handleClose: () => void;
  children: ReactNode;
};
export type OpenModalProps = {
  open: () => void;
  // close: () => void;
};
const Modal = forwardRef<OpenModalProps, ModalProps>(function Modal(
  { children, handleClose },
  ref,
) {
  const refInModal = useRef<null | HTMLDialogElement>(null);
  useImperativeHandle(ref, () => {
    return {
      open: () => {
        console.log("entering");
        refInModal.current?.showModal();
      },
      // close: () => {
      //   refInModal.current?.close();
      // },
    };
  });
  return createPortal(
    <dialog ref={refInModal} className="modal" onClose={handleClose}>
      {children}
    </dialog>,
    document.getElementById("modal-root")!,
  );
});
export default Modal;
