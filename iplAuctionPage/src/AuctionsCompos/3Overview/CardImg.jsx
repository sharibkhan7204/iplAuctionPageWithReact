import React from "react";
import Cardinformation from "./Cardinformation";

const CardImg = (props) => {
  return (
    <div
      style={{ backgroundColor: props.bgColor }}
      className="h-full w-full rounded-2xl"
    >
      <div className="h-[60%] w-full relative">
        <img
          src={props.bgimg}
          alt=""
          className="h-full w-full absolute object-contain inset-0"
        />

        <img
          src={props.logo}
          alt="team"
          className="h-15 w-15 absolute bottom-15 right-28"
        />
      </div>

      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.25)",
        }}
        className="h-[47%] w-full -mt-5 rounded-b-2xl"
      >
        <Cardinformation
          fundRemain={props.fundRemain}
          borderColor={props.borderColor}
        />
      </div>
    </div>
  );
};

export default CardImg;
