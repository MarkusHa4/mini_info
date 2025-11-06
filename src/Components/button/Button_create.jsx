function Button_create({ children, buttonClick }) {
  return (
    <>
      <button
        className=" h-10 w-16  mx-auto my-auto border border-blue-300 rounded-md
         focus:border-blue-500 hover:bg-blue-400 transition-colors ease-in-out duration-200 cursor-pointer"
        onClick={buttonClick}
      >
        {children}
      </button>
    </>
  );
}

export { Button_create };
