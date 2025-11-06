import { Logo } from "./logo";
import { Button } from "./button/Button";

import { Link } from "react-router-dom";

function Header() {
  function button_headerClick(type) {
    console.log("Нажали на", type);
  }
  return (
    <>
      <div
        className="  mx-5 mt-5 flex items-center justify-between px-40 
         "
      >
        <a
          href="https://t.me/smertaCAtyyy"
          className="  px-4 py-1 text-4xl font-bold text-white border-3 border-dashed rounded-md bg-black/75 "
        >
          BUSHI
        </a>

        <div className="grid grid-cols-3 gap-4 ">
          <Button pressingClick={() => button_headerClick("информацию")}>
            информация
          </Button>
          <Button pressingClick={() => button_headerClick("магазин")}>
            <Link to="/Shop">магазин</Link>
          </Button>
          <Button pressingClick={() => button_headerClick("контакты")}>
            контакты
          </Button>
        </div>
      </div>
    </>
  );
}

export { Header };
