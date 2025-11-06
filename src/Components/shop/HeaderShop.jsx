import { Link } from "react-router-dom";
import { Cart } from "./shop_cart_card/Cart";

function Header_shop() {
  //   const [order, setOrder] = useStat([]);

  return (
    <>
      <div className=" h-[68px] mx-5 mt-5 mb-10 flex items-center justify-between px-20  sticky top-2">
        <div className="">
          <button
            className="uppercase  hover:bg-gray-300 hover:border-black hover:text-black
         transition-colors duration-500 cursor-pointer 
  
         font-bold text-center
         px-2 py-0.5
         w-35
         border-3 rounded-md
          "
          >
            <Link to="http://localhost:5173/">назад</Link>
          </button>
        </div>
        <Cart />
      </div>
    </>
  );
}

export { Header_shop };
