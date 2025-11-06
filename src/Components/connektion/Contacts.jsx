import { useState, useEffect } from "react";

const DataInput = () => {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("Data")) {
      localStorage.setItem("Data", JSON.stringify([]));
    }
  }, []);

  const handleSave = () => {
    if (input.trim()) {
      const currentData = JSON.parse(localStorage.getItem("Data")) || [];
      currentData.push(input.trim());
      localStorage.setItem("Data", JSON.stringify(currentData));
      setInput("");
    }
  };

  return (
    <div className="h-[500px] flex items-center  bg-gray-100">
      <div className=" ml-30 w-[700px] h-[300px] bg-white rounded-xl shadow-lg p-4 flex flex-col justify-between">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите текст"
          rows={5}
          className=" text-black w-full h-full resize-none text-lg px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition leading-tight"
          style={{ verticalAlign: "top" }}
        />
        <button
          onClick={handleSave}
          className=" uppercase mt-2 px-4 py-2 text-md  bg-blue-600 text-white rounded-md hover:bg-blue-700 active:scale-95 transition"
        >
          отправить
        </button>
      </div>
    </div>
  );
};

export { DataInput };
