import { ShoppingCart } from "lucide-react";

function Cart(props) {
  const { quantyti = 0 } = props;

  return (
    <div className="">
      <ShoppingCart size={40} className=" cursor-pointer w-[60px] h-[40px]" />
      {quantyti ? <span className="">{quantity}</span> : null}
    </div>
  );
}
export { Cart };
