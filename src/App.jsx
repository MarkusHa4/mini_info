import React from "react";

import { Header } from "./Components/Header";
import { Card } from "./Components/Card";
import { Part1 } from "./Components/Part1";
import { useState } from "react";
import { Inform } from "./Components/info/Info";
import { INFO_DATA } from "./Components/info/Info_Data";

import { DataInput } from "./Components/connektion/Contacts";
import { Window2 } from "./Components/fase/popup_window/Window02";
import { Futer } from "./Components/futer/Futer";

function App() {
  const [content, setContent] = useState("НАЖИМАЙ !");

  function buttonClick(type) {
    setContent(type);
  }
  return (
    <>
      <div className="   bg-[url(img\bg\carpet.jpg)] bg-[auto_800px] bg-top bg-no-repeat ">
        <Header />
        <Inform logo={INFO_DATA[0].logo} />
        <Inform info={INFO_DATA[0].info} />
        <Inform text={INFO_DATA[0].text} />
        <div className="">
          <Card />
        </div>
      </div>
      {/* <Part1 /> */}
      {/* <div className="felx justify-end h-20 mt-30 bg-blue-800 blur-2xl "></div> */}
      {/* <Button pressingClick={() => buttonClick("прив")}>Привет чел</Button>
      <Button pressingClick={() => buttonClick("пока")}>Пока чел</Button>
      <Button pressingClick={() => buttonClick("добри")}>Добрый вечер</Button>

      <p>{content}</p> */}
      <div className=""></div>
      <Window2 />
      {/* <DataInput /> */}

      <Futer />
    </>
  );
}

export default App;
