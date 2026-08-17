# 🛠️ Real-World Implementation Guide: React Castle Rooms (Escape Pod Challenge)

ไฟล์นี้เป็นคู่มือลำดับขั้นตอนการเขียนโค้ด (Step-by-Step Implementation) สำหรับพัฒนาโปรเจกต์มินิ React **Escape Pod Challenge** บน `react-castle-rooms` อ้างอิงจากขั้นตอนการทำงานจริง (Real-World Dev Workflow)

---

## 🏆 Real-World Dev Workflow: ควรเริ่มเขียนอย่างไรในชีวิตจริง?

ในการทำงานจริง Developer มักจะไม่เขียน API หรือ Timer ตั้งแต่แรก แต่จะใช้แนวคิด **"Data-First & Incremental Development (จากกระดูกไปหาเนื้อหนัง)"** โดยแบ่งการพัฒนาออกเป็น 4 Phase ดังนี้:

```text
[Phase 1: Design State] ➔ [Phase 2: Hardcode UI & Mock Data] ➔ [Phase 3: Event Handlers & Flow] ➔ [Phase 4: Real API & Timers]
```

### 📌 ทำไมถึงต้องเริ่มแบบนี้?
- **Debug ง่ายมาก**: หากแอปพัง จะรู้ทันทีว่าพังที่ UI หรือพังที่ API
- **Feedback Loop เร็ว**: เห็นผลลัพธ์ UI บนหน้าจอภายใน 10 นาทีแรก

---

## 📋 Roadmap ตามลำดับการทำงานจริง (Phase 1 ถึง Phase 4)

### 🔹 Phase 1: วางโครงสร้าง State ใน `App.jsx` (สร้างกระดูก)
- [ ] ประกาศ State พื้นฐานรอไว้ใน `App.jsx` (`starterPokemon`, `prisoner`, `rescuePokemon`, `gamePhase`)

### 🔹 Phase 2: Mock ข้อมูลดัมมี่ & ทำ UI (ทำหน้าตาแอป)
- [ ] ใส่ข้อมูล Mock (เช่น Hardcode รูปและชื่อ Pikachu/Seaking) ใน State ไว้ก่อน
- [ ] เขียน UI ใน `App.jsx` และ `09_SecretRoom.jsx` ให้ปุ่มกับกล่องข้อความขึ้นตาม `gamePhase`

### 🔹 Phase 3: เชื่อมต่อ Event Handlers (ทดสอบการเดินหน้าของแอป)
- [ ] เขียน Handler ฟังก์ชันสั้นๆ เมื่อกดปุ่ม เพื่อเปลี่ยนสถานะ `gamePhase`
- [ ] ส่ง Props (Prop Drilling) จาก `App` ➡️ `Castle` ➡️ ... ➡️ `SecretRoom` เพื่อทดสอบว่าปุ่มกดทำงานได้จริง

### 🔹 Phase 4: ใส่ Logic จริง (ใส่สมอง: API, Timers & Confetti)
- [ ] เปลี่ยนจาก Mock Data มาใช้ `useEffect` ดึงข้อมูลจริงจาก PokéAPI (ตาม Pattern ของ Week 08)
- [ ] ใส่ `setInterval` และ Progress Bar ในการหลอมสร้าง Pod (Step 4)
- [ ] ใส่ `canvas-confetti` เมื่อช่วยสำเร็จ

---

## 🛠️ รายละเอียดการเขียนโค้ดแต่ละ Phase

### 📦 Step 1: ติดตั้ง Dependencies
เปิด Terminal ในโฟลเดอร์ `react-castle-rooms` แล้วรันคำสั่ง:
```bash
npm install canvas-confetti
```

---

### 🏗️ Step 2 (Phase 1 & 2): กำหนด State และ Mock Data ใน `App.jsx`

```javascript
import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import Castle from "./components/01_Castle";

const App = () => {
  // State เดิมสำหรับแชท
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // 1. Mock Data สำหรับทดสอบ UI ก่อนต่อ API จริง
  const [starterPokemon, setStarterPokemon] = useState([
    { name: "Pikachu", sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" } }
  ]);
  const [prisoner, setPrisoner] = useState({
    name: "Seaking", sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/119.png" }
  });

  const [rescuePokemon, setRescuePokemon] = useState([]);
  
  // สถานะเกม: 'idle' | 'reinforcements' | 'podBuilding' | 'podBuilt' | 'podArrived' | 'enteringPod' | 'escaped'
  const [gamePhase, setGamePhase] = useState("idle");

  const [podProgress, setPodProgress] = useState(0);
  const [showBuildModal, setShowBuildModal] = useState(false);

  // ...
};
```

---

### 🌐 Step 3 (Phase 4): เปลี่ยนมา Fetch ข้อมูล PokéAPI จริง (Pattern จาก Week 08)

ถอดแบบโครงสร้าง `useEffect` จาก `week-08/React-playground/src/App.jsx` หน้า 71 ของสไลด์:

```javascript
// 1. Fetch Starter Pokemon (Pikachu) สำหรับ Outside
useEffect(() => {
  const fetchStarter = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
      const data = await response.json();
      setStarterPokemon([data]);
    } catch (err) {
      console.error("Error fetching pikachu:", err);
    }
  };
  fetchStarter();
}, []);

// 2. Fetch Prisoner (Seaking) สำหรับ SecretRoom
useEffect(() => {
  const fetchPrisoner = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/seaking");
      const data = await response.json();
      setPrisoner(data);
    } catch (err) {
      console.error("Error fetching prisoner:", err);
    }
  };
  fetchPrisoner();
}, []);
```

---

### ⏱️ Step 4 (Phase 4): [เจาะลึกรายละเอียด] Logic การทำงานของ Progress Bar Timer (Stage 4)

```javascript
useEffect(() => {
  let interval = null;

  if (gamePhase === "podBuilding") {
    interval = setInterval(() => {
      setPodProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);           // 🛑 หยุดการนับเวลา
          setShowBuildModal(false);          // 🙈 ปิดหน้าต่าง Modal
          setGamePhase("podBuilt");          // 🚀 เปลี่ยนสถานะเกมเป็น 'สร้างเสร็จแล้ว'
          setRescuePokemon([...starterPokemon]); // 📦 ย้ายทีมโปเกมอนเข้าเตรียมใน Pod
          return 100;                        // 📌 ล็อกค่าไว้ที่ 100%
        }
        return prev + 4;
      });
    }, 80);
  }

  return () => {
    if (interval) clearInterval(interval);
  };
}, [gamePhase, starterPokemon]);
```

#### 🧠 สรุปกลไกสำคัญ 4 ประการใน Step 4:
1. **Trigger Phase Switching (`gamePhase === "podBuilding"`)**: เปลี่ยนสถานะเพื่อกระตุ้นให้ `useEffect` เริ่มนับเวลา
2. **Functional Updater (`setPodProgress((prev) => ...)`):** ป้องกันปัญหา Stale Closure (ค่า State 0 เก่าค้าง)
3. **Termination Condition (`prev >= 100`)**: เคลียร์ Timer (`clearInterval`), ปิด Modal, ปรับสถานะเป็น `'podBuilt'`
4. **Memory Leak Prevention (Cleanup Function)**: ล้าง Timer ออกจากหน่วยความจำเมื่อ Unmount

---

### 🔘 Step 5 (Phase 3 & 4): Event Handlers ใน `App.jsx`

```javascript
// Stage 3: เรียกกำลังเสริม (ดึงข้อมูล Bulbasaur, Charmander, Squirtle ตามวิธี Week 08)
const handleCallReinforcements = async () => {
  const options = ["bulbasaur", "charmander", "squirtle"];
  try {
    const list = [...starterPokemon];
    for (const name of options) {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();
      list.push(data);
    }
    setStarterPokemon(list);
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

// Stage 8: ปุ่มส่งออกด้านนอก และยิง Confetti
const handleTransportOutside = () => {
  setPrisoner(null);
  setGamePhase("escaped");
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.5 }
  });
};
```

---

### 🔗 Step 6 (Phase 3): Prop Drilling ผ่าน Component Tree
ปรับแก้ไฟล์ Component ตั้งแต่ `01_Castle.jsx` ถึง `08_Nook.jsx` ให้ส่งผ่าน `props`:

```jsx
// ตัวอย่างใน 01_Castle.jsx ถึง 08_Nook.jsx
function Castle(props) {
  return (
    <div className="...">
      <Tower {...props} />
    </div>
  );
}
```

---

### 🚪 Step 7 (Phase 2 & 3): พัฒนา `09_SecretRoom.jsx`
ปรับปรุงไฟล์ `src/components/09_SecretRoom.jsx` เพื่อรับ Props และแสดงผลตามสถานะ `gamePhase`:

```jsx
function SecretRoom({
  question,
  answer,
  handleAnswer,
  prisoner,
  gamePhase,
  rescuePokemon,
  onCallPod,
  onEnterPod,
  onTransportOutside
}) {
  return (
    <div className="w-full bg-slate-800 p-6 rounded-xl flex flex-col items-center border border-slate-700">
      <h2 className="text-3xl font-extrabold mb-4 text-white">SecretRoom</h2>

      {/* Prisoner Status Box */}
      <div className="border-2 border-red-500 bg-slate-900/60 p-4 rounded-xl mb-4 flex flex-col items-center w-64">
        {prisoner ? (
          <>
            <span className="text-red-400 font-bold text-sm mb-2">
              {gamePhase === "enteringPod" ? "Entering the pod..." : "A prisoner is trapped here!"}
            </span>
            {prisoner.sprites?.front_default && (
              <img
                src={prisoner.sprites.front_default}
                alt={prisoner.name}
                className="w-16 h-16 object-contain"
              />
            )}
            <span className="text-slate-300 text-xs mt-1 capitalize">{prisoner.name}</span>
          </>
        ) : (
          <div className="text-center py-2">
            <span className="text-emerald-400 font-bold block text-sm">The prisoner has escaped!</span>
            <span className="text-slate-400 text-xs">The Secret Room is empty.</span>
          </div>
        )}
      </div>

      {/* Pod Interaction UI based on gamePhase */}
      {gamePhase === "podBuilt" && (
        <div className="flex flex-col items-center mb-4">
          <span className="text-purple-300 text-xs mb-2">You sense something waiting just outside...</span>
          <button
            onClick={onCallPod}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-lg text-sm shadow-md"
          >
            Call the Pod!
          </button>
        </div>
      )}

      {gamePhase === "podArrived" && (
        <div className="border border-yellow-400 p-3 rounded-xl mb-4 flex flex-col items-center w-full">
          <span className="text-yellow-400 font-bold text-xs mb-2">The Escape Pod is here!</span>
          <button
            onClick={onEnterPod}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-lg text-sm shadow-md"
          >
            Enter the Pod!
          </button>
        </div>
      )}

      {gamePhase === "enteringPod" && (
        <div className="border border-yellow-400 p-3 rounded-xl mb-4 flex flex-col items-center w-full">
          <span className="text-yellow-400 font-bold text-xs mb-2">The Escape Pod is here!</span>
          <div className="flex gap-2 mb-3">
            {rescuePokemon.map((poke, i) => (
              <span key={i} className="text-[10px] text-slate-300 capitalize">
                {poke.name} {poke.rescued ? "✓" : ""}
              </span>
            ))}
          </div>
          <button
            onClick={onTransportOutside}
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg text-sm shadow-md"
          >
            Transport Outside!
          </button>
        </div>
      )}

      {/* Communication UI */}
      <p className="mb-1 text-purple-300 text-sm">
        Message from outside: <span className="text-yellow-300">{question || "Waiting for a message..."}</span>
      </p>
      <textarea
        value={answer}
        onChange={handleAnswer}
        placeholder="Type your reply here..."
        className="p-2 text-black bg-white rounded mb-2 w-64 text-sm"
        rows={2}
      />
      <p className="text-emerald-400 text-sm">
        Your reply: <span className="text-yellow-300">{answer || "..."}</span>
      </p>
    </div>
  );
}

export default SecretRoom;
```

---

## 🎉 สรุปเรียบร้อย!
โครงสร้างในไฟล์นี้เรียบเรียงตามลำดับ **Real-World Dev Workflow (Phase 1 ➡️ Phase 4)** เดิมที่คุณเข้าใจแล้วเรียบร้อยครับ!
