function ReceivedMsgBottom() {
  return (
    <>
      <article className="received-msg">
        <p className="msg-content">
          She looks so happy! The time we discussed works. How long shall I take
          her out for?
        </p>
      </article>
      
      <article className="service-msg">
        <div className="input-el">
          <input type="radio" id="30min" disabled/>
          <label htmlFor="30min">30 minute walk</label>
        </div>
        <h3 className="price">$29</h3>
      </article>

      <article className="service-msg">
        <div className="input-el">
          <input type="radio" id="30min" disabled/>
          <label htmlFor="30min">1 hour walk</label>
        </div>
        <h3 className="price">$49</h3>
      </article>
    </>
  );
}

export default ReceivedMsgBottom;
