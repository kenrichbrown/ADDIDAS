"use client";
import { useRef } from "react";

const scrolling = [
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/00308de55d6d4c0bb2532fd767753545_9366/Texas_Tech_Red_Raiders_x_Patrick_Mahomes_Too_Cold_Premier_Football_Jersey_White_JN0638_01_laydown.jpg",
    price: "$140",
    name: "Texas Tech Red Raiders x Patrick Mahomes Too Cold Premier Football Jersey",
    quote: "Performance",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/b1f86da323464e51976c866b67ed7a78_9366/MAHOMES_TOO_COLD_WOVEN_ZNE_TRACK_TOP_Grey_KB0314_000_plp_model.jpg",
    price: "$100",
    name: "MAHOMES TOO COLD WOVEN ZNE TRACK TOP",
    quote: "Sportwear",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/ad3d6d029e414c1ba24603629de60f5e_9366/Cow_Print_Samba_Long_Tongue_Shoes_White_JS3931_00_plp_standard.jpg",
    price: "$130",
    name: "Cow Print Samba Long Tongue Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/7f6d738b4bd541a1a17f6370a5953c7f_9366/Samba_OG_Shoes_White_JR8842_00_plp_standard.jpg",
    price: "$100",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/d1c0ca35973b46d3bd297bc403f364f0_9366/Samba_OG_Shoes_White_JR8848_00_plp_standard.jpg",
    price: "$100",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/f9df6b0b30b24b12b01a7d5acb3ee33c_9366/Adicolor_Satin_Wide_Leg_Track_Pants_Green_JV7511_000_plp_model.jpg",
    price: "$85",
    name: "Adicolor Satin Wide Leg Track Pants",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/85fa5cc1f482437ba1a9a6e23da233a5_9366/Samba_OG_Shoes_White_JR8843_00_plp_standard.jpg",
    price: "$95",
    name: "Handball Spezial X Liberty London Shoes Kids",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/498da43906f64f9ca28b328920afaf9f_9366/Handball_Spezial_X_Liberty_London_Shoes_Kids_Multi_JR3883_00_plp_standard.jpg",
    price: "$100",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/606f418a01a14c419ac35e7c84a5e2d2_9366/Samba_OG_Shoes_Brown_JR0891_00_plp_standard.jpg",
    price: "$100",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/4404feeead4944f0a3ba76afa143565b_9366/adidas_Originals_x_Liberty_London_Airliner_Medium_Green_JX3195_00_plp_standard.jpg",
    price: "$70",
    name: "adidas Originals x Liberty London Airliner Medium",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/9b11e2070258471cac6c62e6ae89d4f1_9366/Samba_OG_Shoes_Black_JQ3532_00_plp_standard.jpg",
    price: "$100",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
  {
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/a10361961e2b48f39b2d7087ef73a6e3_9366/Gazelle_Bold_Shoes_Brown_JQ3582_00_plp_standard.jpg",
    price: "$120",
    name: "Samba OG Shoes",
    quote: "Originals",
  },
];
export default function Scroll() {
  const scrollRef = useRef(null);
  function scrollRight() {
    scrollRef.current.scrollLeft + 200;
  }
  function scrollLeft() {
    scrollRef.current.scrollLeft - 200;
  }

  return (
    <div>
      <div className="flex flex-row items-center justify-between pr-15 pl-15">
        <div className="flex flex-row gap-2">
          <button className="border p-1 px-4 bg-black text-white">
            New Arrivals
          </button>
          <button className="border p-1 px-4">Best Sellers</button>
          <button className="border p-1 px-4">New to Sale</button>
        </div>
        <h1 className="text-lg border-b-2 p-2 ">View All</h1>
      </div>
      <div className="relative group">
        <div
          ref={scrollRef}
          className="flex gap-3  overflow-x-scroll pr-15 pl-15 pt-5 "
        >
          <button
            onClick={scrollRight}
            className="text-2xl hidden group-hover:flex absolute right-4 top-40 bg-white px-4 py-2"
          >
            +
          </button>
          <button
            onClick={scrollLeft}
            className="text-2xl hidden group-hover:flex absolute left-4 top-40 bg-white px-4 py-2"
          >
            -
          </button>
          {scrolling.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-5 w-80 flex-shrink-0 hover:border hover:p-1"
            >
              <img src={item.image} alt={item.name} />
              <h1>{item.price}</h1>
              <p className="text-sm h-11">{item.name}</p>
              <h1 className="text-sm">{item.quote}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
