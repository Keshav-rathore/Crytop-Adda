import { useState,useEffect, use } from "react";
import searchIcon from "../assets/search-icon.png";

function CoinTable({ currentPage ,pageNumber,setPageNumber}) {

  const [coins, setCoins] = useState([]);

  useEffect(() => {
    setPageNumber(currentPage);
  }, [currentPage]);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page=${pageNumber}&sparkline=false`)
      .then((response) => response.json())
      .then((data) => setCoins(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, [currentPage,pageNumber]);

  return (
    <div className="space-y-6 max-w-screen mx-auto  ">
      {/* Search Bar */}
      <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 shadow-sm max-w-screen mx-auto">
        <img src={searchIcon} alt="Search Icon" className="w-5 h-5" />
        <input
          type="text"
          placeholder="Search coins..."
          className="flex-1 outline-none text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Coins Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">#</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Name</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Price</th>
              <th className="px-4 py-2 border border-gray-300 text-left">24h%</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Market Cap</th>
              <th className="px-4 py-2 border border-gray-300 text-left"></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin, index) => (
              <tr className="hover:bg-gray-50 transition">
              <td className="px-4 py-2 border border-gray-300">{index+1}</td>
              <td className="px-4 py-2 border border-gray-300 font-medium">{coin.name}</td>
              <td className="px-4 py-2 border border-gray-300">{coin.current_price}</td>
              <td className="px-4 py-2 border border-gray-300 font-medium text-green-600">
                {coin.price_change_percentage_24h}
              </td>
              <td className="px-4 py-2 border border-gray-300">{coin.market_cap}</td>
              <td className="px-4 py-2 border border-gray-300">
                <button className="px-3 py-1 text-sm text-white bg-blue-500 rounded-md hover:bg-blue-600 transition">
                  Bookmark
                </button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CoinTable;
