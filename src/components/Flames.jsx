import { useState } from "react";

export default function Flames() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    let a = name1.toLowerCase().replace(/\s/g,"").split("");
    let b = name2.toLowerCase().replace(/\s/g,"").split("");

    for(let i = 0; i < a.length; i++){
      let idx = b.indexOf(a[i]);
      if(idx !== -1){
        a.splice(i,1);
        b.splice(idx,1);
        i--;
      }
    }

    let count = a.length + b.length;
    let flames = ["F","L","A","M","E","S"];
    let index = 0;

    while(flames.length > 1){
      index = (index + count - 1) % flames.length;
      flames.splice(index,1);
    }

    const map = {
      F:"Friends 💙",
      L:"Love ❤️",
      A:"Affection 🤗",
      M:"Marriage 💍",
      E:"Enemy ⚔️",
      S:"Sibling 🧑‍🤝‍🧑"
    };

    setResult(map[flames[0]]);
  };

  return (
    <div className="bg-white p-10 rounded-xl shadow-lg w-90">
      <h1 className="text-2xl font-bold text-center mb-10">🔥 FLAMES</h1>

      <input
        type="text"
        placeholder="First Name"
        className="w-full p-3 border rounded mb-9"
        value={name1}
        onChange={e => setName1(e.target.value)}
      />

      <input
        type="text"
        placeholder="Second Name"
        className="w-full p-3 border rounded mb-9"
        value={name2}
        onChange={e => setName2(e.target.value)}
      />

      <button
        onClick={calculate}
        className="w-full bg-red-500 text-white p-4 rounded hover:bg-red-600"
      >
        Calculate
      </button>

      {result && (
        <p className="text-center text-xl font-semibold mt-7">
          {result}
        </p>
      )}
    </div>
  );
}
