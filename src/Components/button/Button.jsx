function Button({ children, pressingClick }) {
  return (
    <>
      <button
        className=" bg-black/75 select-none uppercase  hover:bg-gray-300 hover:border-black hover:text-black
         transition-colors duration-500 cursor-pointer 
  
         font-bold text-center 
         px-2 py-0.5
         w-35
         border-3 rounded-md
         
          "
        onClick={pressingClick}
      >
        {children}
      </button>
    </>
  );
}

export { Button };
