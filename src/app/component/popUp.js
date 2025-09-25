export default function Pop({ drop }) {
  return (
    <div className="flex flex-col h-[45vh] translate-y-0.5 z-10 fixed w-full bg-white text-black p-2 duration-500">
      {/* Close Button */}
      <button
        onClick={drop}
        className="self-end text-black border p-3 px-6 mb-5 text-2xl font-extralight"
      >
        X
      </button>

      {/* Content */}
      <div className="flex flex-row justify-evenly w-full pr-40 mt-10">
        {/* Left Section */}
        <div className="flex flex-col items-center gap-2 w-[43%]">
          <h1 className="self-start text-lg font-medium">
            FREE STANDARD SHIPPING WITH ADICLUB
          </h1>
          <p className="text-[13px] self-start">
            Sign up for adiClub to enjoy free standard shipping and earn points
            on every order.
          </p>
          <h1 className="self-start text-lg font-medium underline hover:text-white hover:bg-black cursor-pointer">
            JOIN ADICLUB FOR FREE
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="self-start text-lg font-medium">
            FAST, FREE DELIVERY WITH PRIME
          </h1>
          <p className="text-[13px] self-start">
            Get fast, free delivery on eligible items with Prime.
          </p>
          <h1 className="self-start text-lg font-medium underline hover:text-white hover:bg-black cursor-pointer">
            FAST, FREE PRIME DELIVERY
          </h1>
        </div>
      </div>
    </div>
  );
}
