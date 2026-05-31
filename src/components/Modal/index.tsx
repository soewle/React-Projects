import { useState } from "react";
import Modal from "./modal";
import "./modal.css";

export default function ModalTest() {
  const [showModalPopup, setShowModalPopup] = useState(false);

  function handleToggleModalPopup() {
    setShowModalPopup(!showModalPopup);
  }

  function onClose() {
    setShowModalPopup(false);
  }

  return (
    <div>
      <button onClick={handleToggleModalPopup}>Abrir Modal</button>
      {showModalPopup && (
        <Modal
          id={"custom-id"}
          header={<h1>Cabeçario Customizavel</h1>}
          footer={<h1>Rodapé Customizavel</h1>}
          onClose={onClose}
          body={<div>Body Customizado</div>}
        />
      )}
    </div>
  );
}
