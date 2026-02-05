import React from "react";

const ExDetails = () => {
  return (
    <div className="h-full w-[60%] flex items-start justify-center">
      <div className="h-[65%] w-[90%] mt-5 items-center flex justify-start flex-col gap-10">
        <div>
          <h2 className="text-2xl font-bold text-white">
            MOST EXPENSIVE PLAYER
          </h2>
        </div>
        <div className="flex flex-col items-center">
          <div className="h-25 w-25 rounded-full mb-3">
            <img
              src="https://documents.iplt20.com/ipl/franchises/1764224710_1731685297_1702465948_KKRroundbig.png"
              alt=""
              className="h-full w-full"
            />
          </div>
          <p className="text-xl font-semibold text-white mb-3">Cameron Green</p>
          <p className="text-4xl font-bold text-white">₹ 25.20 cr</p>
        </div>
        <div className="h-30 w-[95%] bg-[#0F0F32]/60 text-white flex items-center justify-around border-t-4 border-orange-400">
          <div className="text-center">
            <p className="text-4xl font-extrabold mb-2">77</p>
            <p className="text-lg">
              Players <br /> Sold
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-extrabold mb-2">29</p>
            <p className="text-lg">
              Overseas <br /> Player Sold
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-extrabold mb-2">₹215.45 cr</p>
            <p className="text-lg">
              Total <br /> Spent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExDetails;
