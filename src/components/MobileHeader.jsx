import avatar from "../assets/avatar.jpg";

function MobileHeader() {
  return (
    <>
      <header>
        <div className="content">
          <section className="left">
            <div className="arrow-left"></div>
            <img src={avatar} alt="user avatar" className="avatar" />
            <article className="user-info">
              <h2>Samuel Green</h2>
              <span className="status">Available to Walk</span>
            </article>
          </section>

          <section className="right">
            <div className="menu-container">
              <div className="menu-dot"></div>
              <div className="menu-dot"></div>
              <div className="menu-dot"></div>
            </div>
          </section>
        </div>
      </header>
    </>
  );
}

export default MobileHeader;
