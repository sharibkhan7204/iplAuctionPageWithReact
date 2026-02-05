import React from "react";

const Cardinformation = (props) => {
  return (
    <div className="h-full w-full  rounded-b-2xl ">
      <div className="h-[50%] w-full flex flex-col items-center justify-center">
        <p className="text-xs font-semibold text-white mb-1">Funds Remaining</p>

        <p className="text-lg font-extrabold text-white">{props.fundRemain}</p>
      </div>
      <div className="flex items-center justify-center">
        <div
          className="h-17 w-[50%] rounded-bl-2xl flex flex-col items-center justify-center"
          style={{
            borderTop: `1px solid ${props.borderColor}`,
            borderRight: `1px solid ${props.borderColor}`,
          }}
        >
          <p className="text-sm font-semibold text-white mb-1">
            Overseas Players
          </p>

          <p className="text-lg font-extrabold text-white">8</p>
        </div>
        <div
          className="h-17 w-[50%] rounded-br-2xl flex flex-col items-center justify-center"
          style={{
            borderTop: `1px solid ${props.borderColor}`,
          }}
        >
          <p className="text-sm font-semibold text-white mb-1">Total Players</p>

          <p className="text-lg font-extrabold text-white">25</p>
        </div>
      </div>
    </div>
  );
};

export default Cardinformation;
