import React, { useState } from "react";

interface Data {
  name: string;
  email: string;
}

interface Display {
  submit: boolean;
}

export default function Ex2() {
  const [display, setDisplay] = useState<Display>({
    submit: false,
  });
  const [data, setData] = useState<Data>({
    name: "",
    email: "",
  });
  const hanldeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
    setDisplay({ submit: false });
  };
  const hanldeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDisplay({ submit: true });
  };
  return (
    <div>
      <form onSubmit={hanldeSubmit}>
        <input
          type="text"
          name="name"
          onChange={hanldeChange}
          placeholder="Name"
        />
        <br />
        <input
          type="text"
          name="email"
          onChange={hanldeChange}
          placeholder="Email"
        />
        <br />
        <button>Gui</button>
      </form>
      <div style={{ display: `${display.submit ? "block" : "none"}` }}>
        <p>Ten: {data.name}</p>
        <p>Email: {data.email}</p>
      </div>
    </div>
  );
}
