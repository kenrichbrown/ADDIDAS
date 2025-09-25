export default function Advert() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-4 bg-black text-white h-80 mt-10">
        <img src="https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/prime_hero_bnr_d_55f57cd769.png" />
        <h1>FAST, FREE DELIVERY</h1>
        <button className="bg-white text-black flex flex-row items-center gap-2 p-3 px-1 font-bold cursor-pointer">
          SHOP NOW
          <img
            className="w-6"
            src="https://img.icons8.com/ios-glyphs/30/long-arrow-right.png"
          />
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <h1 className="font-bold text-3xl text-black pr-15 pl-15 ">
          Popular right now
        </h1>
        <div className="grid grid-cols-3 gap-15 justify-between mt-10 pr-15 pl-15 ">
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            ultraboost 5x
          </h1>
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            samba
          </h1>
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            campus
          </h1>
        </div>
        <div className="grid grid-cols-3 gap-15 justify-between mt-10 pr-15 pl-15 ">
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            oasis
          </h1>
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            gazelle
          </h1>
          <h1 className="font-bold text-4xl text-black border-b-2 p-1">
            spazial
          </h1>
        </div>
      </div>
    </div>
  );
}
