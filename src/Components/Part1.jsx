import { Button_create } from "./button/Button_create";

function Part1() {
  function HeandleClick(type) {
    console.log("нажатие кнопки", type);
  }
  return (
    <div className="  my-10 mx-auto w-300 border-2 rounded-md ">
      <div className="mx-auto max-w-[350px]">
        <div className="grid grid-cols-2">
          <input
            type="email"
            placeholder="Enter email"
            className="block mx-auto mt-20 mb-20 px-5 py-2 rounded-md outline-0 border border-blue-300 border-solid 
       focus:border-blue-600 transition-colors ease-in-out duration-210"
          />

          <Button_create buttonClick={() => HeandleClick("кнопка мыла")}>
            Ввод
          </Button_create>
          {/* <button
            className=" h-10 w-16  mx-auto my-auto border border-blue-300 rounded-md
         focus:border-blue-500 hover:bg-blue-400 transition-colors ease-in-out duration-200"
          >
            create
          </button> */}
        </div>
      </div>
    </div>
  );
}

export { Part1 };
