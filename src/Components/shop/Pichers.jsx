function Pichers_Shop(props) {
  return (
    <>
      <div>{props.photo}</div>
      <div className="  mb-3 uppercase text-center font-extrabold text-lg text-black">
        {props.name}
      </div>
    </>
  );
}
export { Pichers_Shop };
