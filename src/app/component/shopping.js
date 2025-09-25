const shop = [
  {
    image: "/samba.jpg",
    name: "Samba",
    paragraph: "The cheetah print samba is back",
    button: "shop now",
  },
  {
    image: "/shoe.jpg",
    name: "SPEED NEVER GOES OUT OF STYLE",
    paragraph:
      "Explore Evo SL , the running shoe built for fast in all aspects of life.",
    button: "shop now",
  },
  {
    image: "/racks.png",
    name: "CLASS READY: GAZELLE",
    paragraph: "Amplify your style with an icon this school year.",
    button: "shop now",
  },
  {
    image: "/track.jpg",
    name: "SOFT LUX",
    paragraph: "All-day comfort.",
    button: "shop now",
  },
];
export default function Side() {
  return (
    <div className="grid grid-cols-4 pt-15 p-15 gap-2">
      {shop.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-4 hover:border hover:p-1"
        >
          <img src={item.image} />
          <h1 className="text-lg self-start font-bold">{item.name}</h1>
          <p className="self-start text-md h-18">{item.paragraph}</p>
          <button className="cursor-pointer self-start text-lg font-bold border-b-2 p-1 ">
            {item.button}
          </button>
        </div>
      ))}
    </div>
  );
}
