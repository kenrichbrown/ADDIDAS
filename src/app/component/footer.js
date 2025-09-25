export default function Footer() {
  return (
    <div>
      <div className="grid grid-cols-6 px-30  pt-20 pb-20 bg-black text-white">
        <div>
          <ul className="text-sm flex flex-col gap-5">
            <h1 className="font-bold text-[15px]">PRODUCTS</h1>
            <li>Shoes</li>
            <li>Clothing</li>
            <li>Accessories</li>
            <li>Gift Cards</li>

            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Release Dates</li>
            <li>SALE</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm flex flex-col gap-5">
            <h1 className="font-bold text-[15px]">Sports</h1>
            <li>Soccer</li>
            <li>Running</li>
            <li>Basketball</li>
            <li>Football</li>
            <li>Outdoor</li>
            <li>Golf</li>
            <li>Baseball</li>
            <li>Tennis</li>
            <li>Skateboarding</li>
            <li>Workout</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm flex flex-col gap-5">
            <h1 className="font-bold text-[15px]">Collections</h1>
            <li>Black Friday Deals</li>
            <li>adicolor</li>
            <li>Ultraboost</li>
            <li>Forum</li>
            <li>Superstar</li>
            <li>Running Shoes</li>
            <li>adilette</li>
            <li>Stan Smith</li>
            <li>adizero</li>
            <li>Tiro</li>
            <li>Cloudfoam Pure</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm flex flex-col gap-5">
            <h1 className="font-bold text-[15px]">SupportS</h1>
            <li>Help</li>
            <li>Returns & Exchanges</li>
            <li>Shipping</li>
            <li>Order Tracker</li>
            <li>Store Locator</li>
            <li>Size Charts</li>
            <li>Gift Card Balance</li>
            <li>How to Clean Shoes</li>
            <li>Bra Fit Guide</li>
            <li>Breathing for Running</li>
            <li>Promotions</li>
            <li>Sitemap</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm flex flex-col gap-5">
            <li>About Us</li>
            <li>Student Discount</li>
            <li>
              Military &<br></br> Healthcare Discount
            </li>
            <li>adidas Stories</li>
            <li>adidas Apps</li>
            <li>Impact</li>
            <li>People</li>
            <li>Planet</li>
            <li>adiClub</li>
            <li>Affiliates</li>
            <li>Press</li>
            <li>Careers</li>
            <li className="w-30">
              California Transparency in Supply Chains Act
            </li>
            <li className="w-30">Responsible Disclosure</li>
            <li className="w-30">Transparency in Coverage</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm flex w-15 flex-col gap-5">
            <img src="/image copy 2.png" />
            <img src="/image copy 3.png" />
            <img src="/image copy 4.png" />
            <img src="/image copy 5.png" />
            <img src="image copy 6.png" />
            <img src="/image copy 7.png" />
          </ul>
        </div>
      </div>
      <hr className="w-full border-gray-500/90"></hr>
      <div className="flex flex-row gap-4 bg-black text-white text-sm items-center justify-center pt-10 pb-5">
        <div className="flex flex-row items-center gap-2 justify-center">
          {" "}
          <h1>Your Privacy Choices</h1>
          <img className="w-8" src="/image copy 8.png" />
        </div>
        <h1>| Privacy Policy</h1>
        <h1>| Terms and Conditions</h1>
      </div>
      <h1 className="text-center text-sm bg-black text-white pb-10">
        © 2025 adidas America, Inc.
      </h1>
    </div>
  );
}
