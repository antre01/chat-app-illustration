import MobileHeader from "./MobileHeader";
import ChatBox from "./ChatBox";

function Mobile() {
  return (
    <>
      <div className="phone">
        <div className="notch"></div>
        <MobileHeader />
        <ChatBox />
      </div>
    </>
  );
}

export default Mobile;
