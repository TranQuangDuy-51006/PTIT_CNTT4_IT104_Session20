import React, { useEffect, useState } from "react";

export default function Ex5() {
  const [time, setTime] = useState(0);
  useEffect(() => {
    const a = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(a);
    };
  }, []);
  return <div>Time: {time} giay</div>;
}
