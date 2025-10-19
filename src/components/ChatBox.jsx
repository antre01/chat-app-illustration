import ReceivedMsgTop from "./ReceivedMsgTop";
import ReceivedMsgBottom from "./ReceivedMsgBottom";
import SentMsg from "./SentMsg";

function ChatBox() {
  return (
    <>
      <div className="chat-box">
        <section className="left-chat">
          <ReceivedMsgTop />
        </section>
        <section className="right-chat">
          <SentMsg />
        </section>

        <section className="left-chat">
          <ReceivedMsgBottom />
        </section>

        <section className="msg-input-container">
          <div className="send-btn">
            <div className="arrow-right"></div>
          </div>
          <input type="text" placeholder="Type a message.." autoComplete="off" className="msg-input" disabled/>
        </section>

      </div>
    </>
  );
}

export default ChatBox;
