import { COVERS } from "../../Data";
import { Button_shop } from "./Button_shop";
import { Pichers_Shop } from "./Pichers";

function Shop() {
  function buttonClicked() {
    console.log("добавили");
  }

  return (
    <>
      <div className="container mx-auto  md:px-15  max-w-md-[1300px] ">
        <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-16 sm:px-[20px]  ">
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[0]} />

            {/* <Pichers_Shop name={COVERS[0].name} /> */}

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>

          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[1]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>

          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[2]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[3]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[4]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[5]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[6]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[7]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
          <div className="shadow-blue-100    bg-current border-4 border-black rounded-xl ">
            <Pichers_Shop {...COVERS[8]} />

            <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
              Цена: 2500 р.
            </div>
            <Button_shop onClick={buttonClicked} />
          </div>
        </div>
      </div>
    </>
  );
}

export { Shop };
