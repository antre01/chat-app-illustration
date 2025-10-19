import Mobile from "./components/Mobile";
import "../../dist/style.css";

function App() {
  return (
    <>
      <div className="wrapper">
        <div className="main-container">
          <Mobile />
          <article className="main-text">
            <h1>Simple booking</h1>
            <p>
              Stay in touch with our dog walkers through the chat interface.
              This makes it easy to discuss arrangements and make bookings. Once
              the walk has been completed you can rate your walker and book
              again all through the chat.
            </p>
          </article>
        </div>
        <div className="bg-gradient-el-left"></div>
        <div className="bg-gradient-el-right"></div>
      </div>
    </>
  );
}

export default App;
