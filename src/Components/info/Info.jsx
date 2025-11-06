function Inform(props) {
  return (
    <>
      <div className=" mb-10 mx-auto mt-20 py-10 px-5 bg-black/75 shadow-xl text-xl text-center text-white font-bold shadow-black border-2 border-white rounded-xl w-300 ">
        <div className="">{props.logo}</div>
        <div className="">{props.info}</div>
        <div className="">{props.text}</div>
      </div>
    </>
  );
}

export { Inform };
