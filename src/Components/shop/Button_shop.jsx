function Button_shop() {
  return (
    <>
      <div className="grid grid-cols-3 grid-rows-2 ">
        <button
          //   onClick={buttonClicked}
          className="py-2 row-end-2 col-start-2 col-end-2 uppercase border-3 rounded-md font-bold text-lg text-black
             hover:bg-blue-600 hover:text-blue-200 cursor-pointer transition-colors duration-150  "
        >
          добавить
        </button>
      </div>
    </>
  );
}

export { Button_shop };
