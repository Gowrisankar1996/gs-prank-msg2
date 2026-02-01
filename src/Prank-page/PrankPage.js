import React from "react";
import "./PrankPage.css";


const PrankPage = () => {

  const moveNo = (e) => {
    const btn = e.target;
    const box = btn.parentElement; // buttons container
    const maxX = box.clientWidth - btn.clientWidth;
    const maxY = box.clientHeight - btn.clientHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    btn.style.transform = `translate(${x}px, ${y}px)`;
  };

  const yesClicked = () => {
    alert("Yay! ❤️ I knew it 😍");
  };

  return (
    <div className="box">
      <h1>Did you enjoy the cricket Today?</h1>
      <p>if you enjoyed it , click on YES</p>

      <div className="buttons">
        <button onClick={yesClicked}>No</button>
        <button onMouseEnter={moveNo} onTouchStart={moveNo}>Yes</button>
      </div>
    </div>
  );
};

export default PrankPage;
