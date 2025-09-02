import React, { useEffect } from "react";

export default function Ex3() {
  useEffect(() => {
    console.log("Component da duoc render lan dau");
  }, []);
  return (
    <div>
      <p>Chao mung den voi ung dung cua chung</p>
    </div>
  );
}
