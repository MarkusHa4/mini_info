function Card() {
  return (
    <div className="">
      {/* <div className="text-5xl font-bold text-blue-700 text-center mt-15">
        Часть работ
      </div> */}
      <div
        className="w-320 mt-15 mx-auto p-4  rounded-md
     hover:bg-gray-50 transition-colors ease-in-out duration-750 shadow-black shadow-2xl"
      >
        <div className="container mx-auto p-20 h-200 w-300 bg-[url(./src/img/fon.png)]"></div>
      </div>
    </div>
  );
}

export { Card };
