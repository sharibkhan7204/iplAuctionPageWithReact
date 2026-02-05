import React from 'react'
import Header from './AuctionsCompos/1Header/Header'
import ExpensivePlayer from './AuctionsCompos/2ExpensivePlayerVideoAndDetails/ExpensivePlayer'
import Overview from './AuctionsCompos/3Overview/Overview'












const iplTeams = [
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224441_1731684872_1702465555_CSKroundbig.png",
    fundRemain: "₹2,40,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-csk.png",
    bgColor: "#F5E617",   // CSK - Yellow
    borderColor: "#00AEEF"   // CSK – Blue Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224517_1731685245_1702465727_DCroundbig.png",
    fundRemain: "₹35,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-csk.png",
    bgColor: "#2E4A8A",   // DC - Navy Blue
    borderColor: "#EF1A2D"   // DC – Red Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224585_1731685262_1702465836_GTroundbig.png",
    fundRemain: "₹1,95,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-gt.png",
    bgColor: "#0B1F3A",   // GT - Dark Navy
    borderColor: "#D4AF37"   // GT – Gold Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224710_1731685297_1702465948_KKRroundbig.png",
    fundRemain: "₹45,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-gt.png",
    bgColor: "#3B235D",   // KKR - Purple
    borderColor: "#FDB913"   // KKR – Yellow/Gold Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224788_1731684320_1702466030_LSGroundbig.png",
    fundRemain: "₹4,55,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-gt.png",
    bgColor: "#1E355C",   // LSG - Dark Blue
  borderColor: "#F47920"   // LSG – Orange Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224870_1731684308_1702466090_MIroundbig.png",
    fundRemain: "₹55,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-gt.png",
    bgColor: "#2D5F8B",   // MI - Blue
    borderColor: "#D1AB3E"   // MI – Gold Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764224961_1731685190_1702466143_PBKSroundbig.png",
    fundRemain: "₹3,50,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-pk.png",
    bgColor: "#ED1C24",   // PBKS - Red
    borderColor: "#FFFFFF"   // PBKS – White Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764225018_1743157275_RRroundbig.png",
    fundRemain: "₹2,65,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-rr.png",
    bgColor: "#D81B8A",   // RR - Pink
    borderColor: "#004C93"   // RR – Blue Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764225174_1731684948_1702466217_RCBroundbig.png",
    fundRemain: "₹25,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-rcb.png",
    bgColor: "#C62828",   // RCB - Dark Red
    borderColor: "#000000"   // RCB – Black Border
  },
  {
    logo: "https://documents.iplt20.com/ipl/franchises/1764225435_1731685022_1702466366_SRHroundbig.png",
    fundRemain: "₹5,45,00,000",
    bgImage: "https://www.iplt20.com/assets/images/back-bg-rcb.png",
    bgColor: "#F26522",   // SRH - Orange
    borderColor: "#FFD200"   // SRH – Yellow Border
  }
];



const App = () => {
  return (
    <div className='AuctionParent'>
      <Header />
      <ExpensivePlayer />
      <Overview iplTeams={iplTeams}/>
    </div>
  )
}

export default App
