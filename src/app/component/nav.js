export default function List() {
  return (
    <div className="flex flex-col gap-2 p-2 pl-15 pr-15 bg-white ">
      <div>
        <ul className="flex flex-row gap-3 text-black w-full justify-end  items-center text-[12px]">
          <li>help</li>
          <li>orders and returns</li>
          <li>gift cards</li>
          <li>join adiClub</li>
        </ul>
      </div>
      <div className="flex flex-row items-center justify-between w-full">
        <img className="w-15" src="/download.svg" />
        <ul className="flex flex-row gap-6 items-center  pl-35 text-md">
          <li className="font-bold group relative">
            <a className="hover:border-b-2  p-1">MEN</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-260] lg:left-[-372] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>

          <li className="font-bold group relative">
            <a className="hover:border-b-2  p-1">WOMEN</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-370] lg:left-[-435] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>

          <li className="font-bold group relative">
            <a className="hover:border-b-2  p-1">KIDS</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-260] lg:left-[-530] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>
          <li className=" group relative">
            <a className="hover:border-b-2  p-1">BACK TO SCHOOL</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-260] lg:left-[-600] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>
          <li className=" group relative">
            <a className="hover:border-b-2  p-1">SALE</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-260] lg:left-[-774] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>
          <li className="group relative">
            <a className="hover:border-b-2  p-1">NEW & TRENDING</a>
            <div className="hidden group-hover:flex bg-transparent pt-4 shadow-2xl z-50 w-[100vw] h-[70vh] absolute top-4 md:left-[-260] lg:left-[-848] ">
              <div className=" bg-white w-full  border-t-1 border-gray-300/55 ">
                <p className="font-bold text-4xl"></p>
              </div>
            </div>
          </li>
        </ul>
        <div className="flex flex-row items-center gap-3 ">
          <div className="p-1 px-5 border-gray-100  gap-2 flex flex-row items-center bg-gray-400/20 ">
            <input className="outline-none w-30" placeholder="search" />
            <img
              className="w-6"
              src="https://img.icons8.com/ios-glyphs/30/search--v1.png"
            />
          </div>
          <div className="flex flex-row items-center gap-4">
            <img
              className="w-6"
              src="https://img.icons8.com/windows/32/gender-neutral-user.png"
            />
            <img
              className="w-6"
              src="https://img.icons8.com/windows/32/like--v1.png"
            />
            <img
              className="w-6"
              src="https://img.icons8.com/windows/32/shopping-bag.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
