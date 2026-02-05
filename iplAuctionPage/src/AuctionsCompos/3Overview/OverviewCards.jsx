import React from "react";
import Cardimg from "./Cardimg";

const OverviewCards = (props) => {
  return (
    <div className="h-full w-full flex flex-wrap gap-5 overflow-hidden shrink-0 items-center justify-center ">
      {props.iplTeams.map((elem, index) => (
        <div
          key={index}
          className="h-[45%] w-[18%] rounded-2xl"
          style={{
            border: `1px solid ${elem.borderColor}`,
          }}
        >
          <Cardimg
            logo={elem.logo}
            bgimg={elem.bgImage}
            fundRemain={elem.fundRemain}
            bgColor={elem.bgColor}
            borderColor={elem.borderColor}
          />
        </div>
      ))}

      {/* <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div>
    <div className='h-[45%] w-[18%] bg-amber-300 rounded-2xl'></div> */}
    </div>
  );
};

export default OverviewCards;
