import React, { useState } from "react";

export default function Ex1() {
  const [text, setText] = useState<string>("");
  const hanldeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return (
    <div>
      <input
        type="text"
        name=""
        id=""
        onChange={hanldeChange}
        placeholder="Nhap vao day"
      />
      <p>{text.length > 5 ? "Chuoi nhap vao dai hon 5 ky tu" : ""}</p>
    </div>
  );
}
