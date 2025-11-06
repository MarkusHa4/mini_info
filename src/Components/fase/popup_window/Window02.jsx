import { useState } from "react";

function Window2() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <div className="h-15"></div>
      {/* <button className="" onClick={openModal}>
        <img
          className=" w-[370px]    "
          src="\src\img\osnPhoto\2.png"
          alt="Besties"
        />
      </button> */}

      {isOpen && (
        <div style={overlayStyle} onClick={closeModal}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <h2>Modal Title</h2>
            <p>This is a modal window.</p>
            <button className="bg-black" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "300px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
};

{
  /* <div className=" mx-30 pt-30 grid grid-cols-2 gap-10">
          <div className="  flex justify-center items-center text-4xl font-bold text-black ">
            мягкий летний цветочный дизайн сделаный в стиле детских рисунков
          </div>
          <img
            className=" bg-white/20 shadow-2xl shadow-black rounded-[40px] "
            src="\src\img\osnPhoto\2.png"
            alt="Besties"
          /> 
        </div> */
}

export { Window2 };
