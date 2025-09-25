export default function Hero() {
  return (
    <div className="bg-[url('/promo_fw25_eoq_sale_bnr_d_adb127a080.png')] bg-center bg-no-repeat bg-cover h-[90vh] w-full">
      <div className="flex flex-col pt-100 pl-15 gap-2">
        <div className="flex flex-col items-center gap-1">
          <h1 className="bg-white self-start text-[20px] font-bold">
            UP TO 40% OFF
          </h1>
          <p className="bg-white self-start w-[24rem]">
            You still have time to save for next season during the Fall Refresh
            Sale.
          </p>
        </div>
        <div className="flex flex-row items-center gap-2 self-start pt-3">
          <div className="flex flex-row gap-2 p-1 px-4 bg-white">
            <h1>MEN</h1>{" "}
            <img
              className="w-6"
              src="https://img.icons8.com/ios/50/long-arrow-right--v1.png"
            />
          </div>
          <div className="flex flex-row gap-2 p-1 px-5 bg-white">
            <h1>WOMEN</h1>{" "}
            <img
              className="w-6"
              src="https://img.icons8.com/ios/50/long-arrow-right--v1.png"
            />
          </div>
          <div className="flex flex-row gap-2 p-1 px-4 bg-white">
            <h1>KIDS</h1>{" "}
            <img
              className="w-6"
              src="https://img.icons8.com/ios/50/long-arrow-right--v1.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
