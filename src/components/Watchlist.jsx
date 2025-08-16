import React from "react";

function Watchlist() {
  const watchlistData = [
    { id: 1, name: "Bitcoin", price: "$30,000", change: "+2.5%", marketCap: "$600B" },
    { id: 2, name: "Ethereum", price: "$2,000", change: "-1.2%", marketCap: "$240B" },
    { id: 3, name: "Solana", price: "$150", change: "+5.0%", marketCap: "$60B" },
  ];

  return (
    <div className="m-4 p-6 bg-white  max-w-screen-xl mx-auto">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Watchlist</h1>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg overflow-hidden">
        <table className="min-w-full border border-gray-300 rounded-xl">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 border  border-gray-300 text-left">#</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Name</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Price</th>
              <th className="px-4 py-2 border border-gray-300 text-left">24h</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Market Cap</th>
              <th className="px-4 py-2 border border-gray-300 text-left"></th>
            </tr>
          </thead>
          <tbody>
            
              <tr  className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">1</td>
                <td className="px-4 py-2 border border-gray-300">Bitcoin</td>
                <td className="px-4 py-2 border border-gray-300">$30,000</td>
                <td className="px-4 py-2 border border-gray-300 font-medium">+2.5%</td>
                <td className="px-4 py-2 border border-gray-300">$600B</td>
                <td className="px-4 py-2 border border-gray-300">
                  <button className="px-3 py-1 text-sm text-white bg-red-500 rounded-md hover:bg-red-600 transition">
                    Remove
                  </button>
                </td>
              </tr>
           
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Watchlist;
