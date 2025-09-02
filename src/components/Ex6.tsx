import React, { useEffect, useRef, useState } from "react";
import "../App.css";
export default function Ex6() {
  const [display, setDisplay] = useState("none");
  const inputRef = useRef<HTMLInputElement>(null);
  const modal = () => {
    setDisplay(display == "none" ? "flex" : "none");
  };

  useEffect(() => {
    if (display == "block") {
      inputRef.current?.focus();
    }
  }, [display]);
  return (
    <div>
      <button onClick={modal}>Bat modal</button>
      <div style={{ display: display }} className="coat">
        <div className="modal">
          <h1>Dang nhap</h1>
          <input ref={inputRef} type="text" />
          <br />
          <button onClick={modal}>Dong</button>
        </div>
      </div>
    </div>
  );
}
