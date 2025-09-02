import React, { useEffect, useState } from "react";

export default function Ex4() {
  const [title, setTitle] = useState("Trang Web cua toi");
  useEffect(() => {
    document.title = title;
  }, [title]);
  const hanldeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };
  return (
    <div>
      <input type="text" onChange={hanldeChange} />
    </div>
  );
}
