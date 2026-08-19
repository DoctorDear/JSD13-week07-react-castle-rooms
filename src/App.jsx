import React, { useEffect, useState } from "react";
import Castle from "./components/01_Castle";
import confetti from "canvas-confetti";

const App = () => {
  // declare React's a state variable
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // state for Escape Pod Challenge
  const [starterPokemon, setStaterPokemon] = useState([]);
  const [prisoner, setPrisoner] = useState(null);
  const [rescuePokemon, setRescuePokemon] = useState([]);
  const [gamePhase, setGamePhase] = useState("idle");

  // Status: 'idle' | 'reinforcements' | 'podBuilding' | 'podBuilt' | 'podArrived' | 'enteringPod' | 'escaped'
  const [podProgress, setPodProgress] = useState(0);
  const [showBuildModal, setShowBuildModal] = useState(false);
  const [loadError, setLoadError] = useState(false);

  // Stage 1: Fetch PokeAPI
  // 1. Fetch Starter Pokemon (Pikachu) สำหรับ Outside
  useEffect(() => {
    const fetchStater = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon/pikachu",
        );
        const data = await response.json();
        setStaterPokemon([data]);
      } catch (err) {
        console.error("Error fetching pikachu", err);
      }
    };
    fetchStater;
  }, []);

  // 2. Fetch Prisoner (Seaking) สำหรับ SecretRoom
  useEffect(() => {
    const fetchPrisoner = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon/seaking",
        );
        const data = await response.json();
        setPrisoner(data);
      } catch (err) {
        console.error("Error fetching prisoner", err);
      }
    };
    fetchPrisoner();
  }, []);

  // Stage 2: build Timer for Progress Bar
  useEffect(() => {
    let interval = null;
    // เริ่มทำงานเฉพาะเมื่อเกมอยู่ในสถานะกำลังสร้างยาน ("podBuilding")
    if (gamePhase === "podBuilding") {
      interval = setInterval(() => {
        setPodProgress((prev) => {
          // ถ้าความคืบหน้าถึง 100% แล้ว
          if (prev >= 100) {
            clearInterval(interval); // หยุดการทำงานของ Timer
            setShowBuildModal(false); // ปิด Modal สร้างยาน
            setGamePhase("podBuilt"); // เปลี่ยนสถานะเกมเป็นสร้างยานเสร็จสมบูรณ์
            setRescuePokemon([...starterPokemon]); // คัดลอกรายชื่อโปเกมอนเริ่มต้นเข้าทีมกู้ภัย
            return 100; // ล็อกค่าเปอร์เซ็นต์ไว้ที่ 100%
          }
          return prev + 4; // เพิ่มเปอร์เซ็นต์ทีละ 4% ทุกๆ 80ms
        });
      }, 80);
    }
    // Cleanup Function: ล้าง interval ทิ้งเมื่อเปลี่ยนสถานะหรือ unmount เพื่อป้องกัน Memory Leak
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gamePhase, starterPokemon]);

  // fn zone
  const handleQuestion = (e) => {
    console.log(e);
    setQuestion(e.target.value);
  };

  const handleAnswer = (e) => {
    console.log(e);
    setAnswer(e.target.value);
  };

  // Stage 3: เรียกกำลังเสริม
  const handleCallReinforcements = async () => {
    const options = ["bulbasaur", "charmander", "squirtle"];
    try {
      const list = [...starterPokemon];
      for (const name of options) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await res.json();
        list.push(data);
      }
      setStaterPokemon(list);
    } catch (err) {
      console.error(err);
    }
    setGamePhase("reinforcements");
  };

  // Stage 4: ปุ่มเริ่มสร้าง Pod
  const handleBuildEscapePod = () => {
    setPodProgress(0);
    setShowBuildModal(true);
    setGamePhase("podBuilding");
  };

  // Stage 6: ปุ่มเรียก Pod เข้ามาห้องลับ
  const handleCallPod = () => {
    setGamePhase("podArrived");
  };

  // Stage 7: ปุ่มพานักโทษขึ้น Pod
  const handleEnterPod = () => {
    setGamePhase("enteringPod");
    if (prisoner) {
      setRescuePokemon([...starterPokemon, { ...prisoner, rescued: true }]);
    }
  };
  const handleTransportOutside = () => {
    setPrisoner(null);
    setGamePhase("escaped");
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 font-sans">
      <p className="mb-2 text-purple-300">
        Message for Secret Room:
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>
      <textarea
        value={question}
        onChange={handleQuestion}
        placeholder="Type your message here"
        className="p-2 text-black bg-white rounded mb-2 w-64"
      />
      <p className="mb-2 text-green-300">
        Reply from Secret Room:
        <span className="text-yellow-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      <Castle
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        prisoner={prisoner}
        gamePhase={gamePhase}
        rescuePokemon={rescuePokemon}
        starterPokemon={starterPokemon}
        onCallPod={handleCallPod}
        onEnterPod={handleEnterPod}
        onTransportOutside={handleTransportOutside}
      />
    </div>
  );
};

export default App;
