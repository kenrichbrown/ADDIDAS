"use client";
import Pop from "./component/popUp";
import Hero from "./component/hero";
import Scroll from "./component/scroll";
import List from "./component/nav";
import Side from "./component/shopping";
import Advert from "./component/advert";
import Related from "./component/related";
import SecondList from "./component/secondList";
import Footer from "./component/footer";
import React, { useState } from "react";
export default function Home() {
  const [dropDown, setDropDown] = useState(false);

  function close() {
    setDropDown(false);
  }
  function open() {
    setDropDown(true);
  }

  return (
    <div>
      {/* Pop up */}
      <div
        onClick={open}
        className="flex flex-row items-center justify-center gap-2 w-full p-2 bg-black cursor-pointer "
      >
        <h1 className=" text-white text-center text-sm font-medium">
          FAST, FREE DELIVERY WITH PRIME
        </h1>
        <img
          className="w-6"
          src="https://img.icons8.com/ios-glyphs/30/FFFFFF/expand-arrow--v1.png"
        />
      </div>
      {dropDown && <Pop drop={close} />}

      {/* Nav list */}
      <List />
      <Hero />
      <Side />
      <Scroll />
      <Advert />
      <Related />
      <SecondList />
      <Footer />
    </div>
  );
}
