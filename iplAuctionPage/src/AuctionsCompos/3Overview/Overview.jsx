import React from "react";
import OverviewNav from "./OverviewNav";
import OverviewCards from "./OverviewCards";
import Galary from "./Galary";

const Overview = (props) => {
  return (
    <div className="flex items-center justify-center -mt-55 z-10 relative">
      <div className="min-h-screen w-[85%] bg-gray-300 rounded-3xl">
        <OverviewNav />
        <div className="h-160 w-full">
          <OverviewCards iplTeams={props.iplTeams} />
        </div>

        <div>
          <Galary />
        </div>
      </div>
    </div>
  );
};

export default Overview;
