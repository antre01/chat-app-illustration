import DogImg1 from "../assets/dog-image-1.jpg";
import DogImg2 from "../assets/dog-image-2.jpg";
import DogImg3 from "../assets/dog-image-3.jpg";

function SentMsg() {
  return (
    <>
      <article className="img-sent">
        <img src={DogImg1} alt="dog image" />
        <img src={DogImg2} alt="dog image" />
        <img src={DogImg3} alt="dog image" />
      </article>
      <article className="sent-msg">
        <p className="msg-content">
          Here are a few pictures. She’s a happy girl!
        </p>
      </article>
      <article className="sent-msg">
        <p className="msg-content">Can you make it?</p>
      </article>
    </>
  );
}

export default SentMsg;
