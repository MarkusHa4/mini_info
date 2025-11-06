import { COVERS } from "../../Data";
import { Button_shop } from "./Button_shop";

const GOODS = [
  {
    card: (
      <div className="shadow-blue-100 mx-auto mb-10 w-100 h-130 bg-current border-4 border-black rounded-xl ">
        <Pichers_Shop {...COVERS[0]} />

        {/* <Pichers_Shop name={COVERS[0].name} /> */}

        <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
          Цена: 2500 р.
        </div>
        <Button_shop onClick={buttonClicked} />
      </div>
    ),
  },
  {
    card: (
      <div className="shadow-blue-100 mx-auto mb-10 w-100 h-130 bg-current border-4 border-black rounded-xl ">
        <Pichers_Shop {...COVERS[1]} />

        {/* <Pichers_Shop name={COVERS[0].name} /> */}

        <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
          Цена: 2500 р.
        </div>
        <Button_shop onClick={buttonClicked} />
      </div>
    ),
  },
  {
    card: (
      <div className="shadow-blue-100 mx-auto mb-10 w-100 h-130 bg-current border-4 border-black rounded-xl ">
        <Pichers_Shop {...COVERS[2]} />

        {/* <Pichers_Shop name={COVERS[0].name} /> */}

        <div className=" pl-2 mb-2 uppercase font-bold font-sans text-black">
          Цена: 2500 р.
        </div>
        <Button_shop onClick={buttonClicked} />
      </div>
    ),
  },
];

export { GOODS };
