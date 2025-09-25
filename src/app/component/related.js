const secondShop = [
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/ED_087_How_to_Clean_Shoes_mh_d_f0806a86f8.jpg",
    name: "How To Clean Shoes",
    quote:
      "Get down and dirty with adidas and learn how to clean your sneakers the right way.",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/edi_fw25_sambasizeguide_bnr_d_3_4126acc079.jpg",
    name: "The adidas Samba Size Guide",
    quote:
      "Tired of asking are Sambas true to size? Check out our official adidas Samba size chart for all you need to find your perfect Samba style and fit..",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/Edi_SS_24_How_to_Style_a_Tennis_Skirt_mh_d_c09648994f.jpg",
    name: "Ace the Looks: How to Style a Tennis Skirt",
    quote:
      "Are you ready to serve? Learn how to style your tennis skirt outfits with adidas.",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/how_to_style_a_soccer_jersey_mh_d_215_1035532_5578c26900.jpg",
    name: "How To Style A Soccer Jersey",
    quote:
      "From sporty to flirty to polished, the soccer jersey is a surprisingly versatile wardrobe hero. Get inspired on how to style a jersey in",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/how_to_lace_sneakers_mh_d_221_1062527_320f9893b3.jpg",
    name: "6 creative ways to lace up your sneakers with instruction",
    quote:
      "Take your sneakers game to the next level with our guide on how to tie shoelace in diffrent styles. from straight lacing to ladder",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_gif,fl_lossy,q_auto/exercise_burnout_hero_d_215_994975_77b7589ad2.gif",
    name: "Ways To Avoid Exercise Burnout",
    quote:
      "Feeling over the workout before even starting? Learn the signs of gym burnout and how to avoid it so you can get back to enjoying your",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/how_to_do_a_lunge_mh_d_221_1036927_d975f2a9e6.jpg",
    name: "Let's Lunge: How To Properly Do A Lunge",
    quote:
      "Show your legs some love by learning how to properly do a lunge, plus three other lunge variations for a strong lower body.",
  },
  {
    image:
      "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/how_to_lace_running_shoes_mh_d_221_1061995_ea34f6b109.jpg",
    name: "How To Lace Running Shoes",
    quote:
      "Whether you have wide feet, numb toes, or a heel that lifts with every step, learn how to tie running shoes to alleviate these common running",
  },
];
export default function Related() {
  return (
    <div className="flex gap-7 overflow-x-scroll  px-15 items-center pt-20 pb-10">
      {secondShop.map((item, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 w-[320px] flex-shrink-0"
        >
          <img
            src={item.image}
            className="h-60 w-full object-cover rounded-md"
          />

          <p className="text-md font-bold text-justify ">{item.name}</p>
          <h1 className="text-sm text-justify ">{item.quote}</h1>
        </div>
      ))}
    </div>
  );
}
