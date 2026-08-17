# 🚀 React Castle Rooms: Escape Pod Challenge - Implementation Guide

เอกสารคู่มือสำหรับการพัฒนา มินิโปรเจกต์ **React Castle Rooms - Escape Pod Challenge** (Week 07) โดยประยุกต์ใช้งานการ Fetch API ตามตัวอย่างใน **Week 08 (`React-playground`)** และเรียบเรียงลำดับการเขียนตามขั้นตอนการทำงานจริง (Real-World Dev Workflow)

---

## 📌 1. Overview & Real-World Workflow

เป้าหมายของโปรเจกต์นี้คือการฝึกฝนทักษะ React ผ่านการสร้างระบบพา Pokemon หลบหนีออกจากปราสาท (Stage 1 ถึง Stage 8):
- **State Elevation (Lifting State Up)**: เก็บ State หลักทั้งหมดไว้ที่ `App.jsx`
- **Prop Drilling**: ส่งผ่าน Props และ Callbacks ผ่าน Component ลำดับชั้น 9 ชั้น
- **Side Effects & Data Fetching**: ดึงข้อมูลจาก PokéAPI ด้วย `useEffect` (ตาม pattern `const fetchPokemon = async () => ...` ใน Week 08)
- **Timer & Modal**: สร้างหลอดความคืบหน้า (Progress Bar) ในการสร้าง ยาน ด้วย `setInterval`
- **Conditional Rendering & Event Handling**: ปรับเปลี่ยนหน้าตา UI ตามสถานะ `gamePhase` และยิงเอฟเฟกต์พลุกระดาษ (`canvas-confetti`) เมื่อทำภารกิจสำเร็จ

### 🏆 ลำดับการ Dev จริง (Phase 1 ➡️ Phase 4):
```text
[Phase 1: Design State] ➔ [Phase 2: Hardcode UI & Mock Data] ➔ [Phase 3: Event Handlers & Flow] ➔ [Phase 4: Real API & Timers]
```

---

## 🛠️ 2. Setup & Dependencies

### 2.1 Git Branch Setup
```bash
# Branch สำหรับเก็บโค้ดเริ่มต้นเดิม
git checkout old

# Branch สำหรับพัฒนาฟีเจอร์ใหม่
git checkout -b feat/escape-pod-challenge
```

### 2.2 Install Canvas Confetti
```bash
npm install canvas-confetti
```

---

## 🌐 3. Fetch API Pattern (อ้างอิงจาก Week 08)

ใน `week-08/React-playground/src/App.jsx` มีการเขียน Fetch API ดังนี้:

```javascript
useEffect(() => {
  const fetchPokemon = async () => {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );
    const data = await response.json();
    setPokemon(data);
  };
  fetchPokemon();
}, [pokemonName]);
```

---

## ⏱️ 4. [เจาะลึก Logic] Step 4 - Timer & Progress Bar System

ใน Step 4 (Stage 4) มีความสำคัญมากในการทำความเข้าใจการทำงานของ **`useEffect`**, **`setInterval`**, และ **Cleanup Function**:

### 🧠 สรุปการทำงาน 4 ส่วนสำคัญ:
1. **Trigger Phase Switching (`gamePhase === "podBuilding"`)**:
   * เมื่อผู้ใช้กดปุ่ม **"Build Escape Pod!"** จะตั้งค่า `showBuildModal = true` และ `gamePhase = "podBuilding"`
   * การเปลี่ยน `gamePhase` จะกระตุ้นให้ `useEffect` เริ่มนับเวลาถอยหลัง/สร้าง Pod

2. **Functional State Updates (`setPodProgress((prev) => ...)`):**
   * ใช้รูปแบบ `(prev) => prev + 4` เพื่อป้องกันปัญหา **Stale Closure** (ซึ่งจะเกิดขึ้นเมื่อฟังก์ชันใน `setInterval` อ้างอิงค่า State เก่าค้างอยู่)

3. **Termination Condition (`prev >= 100`)**:
   * เมื่อเปอร์เซ็นต์วิ่งถึง 100 จะทำ 4 อย่างทันที:
     - สั่งหยุดนับเวลาด้วย `clearInterval(interval)`
     - ปิดหน้าต่าง Modal (`setShowBuildModal(false)`)
     - เปลี่ยนสถานะเกมเป็น `'podBuilt'`
     - คัดลอกทีมโปเกมอนใส่ใน `rescuePokemon`

4. **Cleanup Function (ป้องกัน Memory Leak)**:
   * คืนค่าฟังก์ชัน `return () => { if (interval) clearInterval(interval); }` เพื่อทำลาย Timer ออกจากหน่วยความจำเมื่อ Component Unmount หรือเมื่อ State เปลี่ยนแปลง

---

## 🔗 5. Component Tree & Prop Drilling Path

```text
App.jsx
└── 01_Castle.jsx
    └── 02_Tower.jsx
        └── 03_Chamber.jsx
            └── 04_Room.jsx
                └── 05_Hall.jsx
                    └── 06_Corridor.jsx
                        └── 07_Gallery.jsx
                            └── 08_Nook.jsx
                                └── 09_SecretRoom.jsx
```

### Props ที่ต้องส่งลงไปถึง `09_SecretRoom.jsx`:
- `prisoner`
- `gamePhase`
- `question` / `answer` / `handleAnswer`
- Handlers สำหรับกดปุ่มใน Secret Room

---

## 🎮 6. Step-by-Step Implementation Guide

### 🟢 Stage 1 & 2: Emergency Signal Response
1. ดึงข้อมูล **Pikachu** (`https://pokeapi.co/api/v2/pokemon/pikachu`)
2. ดึงข้อมูล **Seaking** (`https://pokeapi.co/api/v2/pokemon/seaking`)
3. เมื่อ `SecretRoom` ส่งข้อความตอบกลับ (`answer` ไม่เป็นค่าว่าง หรือมีคำว่า `"help"`):
   - แสดงปุ่ม **"Call for Reinforcements!"** ที่ฝั่ง Outside (`App.jsx`)

---

### 🔵 Stage 3: Fetching Reinforcements
1. เมื่อกดปุ่ม **"Call for Reinforcements!"**:
   - Fetch ข้อมูล Pokemon เพิ่มเติม (`bulbasaur`, `charmander`, `squirtle`)
   - เปลี่ยนสถานะปุ่มเป็น **"Build Escape Pod!"**

---

### 🟡 Stage 4: Escape Pod Building (Modal & Progress Bar)
1. เมื่อกดปุ่ม **"Build Escape Pod!"**:
   - ตั้งค่า `showBuildModal = true` และ `gamePhase = 'podBuilding'`
   - ใช้ `useEffect` ร่วมกับ `setInterval` เพื่อเพิ่ม `podProgress` จาก `0` ถึง `100`
2. เมื่อ `podProgress === 100`:
   - ปิด Modal (`showBuildModal = false`)
   - อัปเดต `gamePhase = 'podBuilt'`
   - แสดงปุ่ม/สถานะ **"All aboard the Escape Pod!"**

---

### 🟣 Stage 5 & 6: Pod Arrival at Secret Room
1. ใน `09_SecretRoom.jsx`:
   - ถ้า `gamePhase === 'podBuilt'`: แสดงข้อความ *"You sense something waiting just outside..."* และปุ่ม **"Call the Pod!"**
   - เมื่อกด **"Call the Pod!"**: อัปเดต `gamePhase = 'podArrived'`
   - ถ้า `gamePhase === 'podArrived'`: แสดงกรอบ **"The Escape Pod is here!"** พร้อมรายชื่อทีมช่วยเหลือและปุ่ม **"Enter the Pod!"**

---

### 🔴 Stage 7: Boarding the Pod
1. เมื่อกดปุ่ม **"Enter the Pod!"**:
   - ย้าย `prisoner` เข้าไปรวมใน `rescuePokemon` (ขึ้นสถานะ `Seaking ✓`)
   - อัปเดต `gamePhase = 'enteringPod'`
   - แสดงปุ่ม **"Transport Outside!"**

---

### 🎆 Stage 8: Transport & Celebration
1. เมื่อกดปุ่ม **"Transport Outside!"**:
   - ตั้งค่า `prisoner = null` (ใน Secret Room แสดงข้อความ *"The Secret Room is empty."* และ *"The prisoner has escaped!"*)
   - อัปเดต `gamePhase = 'escaped'`
   - เรียกใช้ `confetti()` จาก `canvas-confetti` เพื่อยิงพลุกระดาษฉลอง!

---

## 🧪 7. Verification Checklist
- [ ] ติดตั้ง `canvas-confetti` สำเร็จ
- [ ] สื่อสารข้อความ `question` / `answer` ระหว่าง Outside และ SecretRoom ได้
- [ ] ดึงข้อมูล PokéAPI ด้วย Pattern เดียวกับ Week 08 ได้ถูกต้อง (`pokemon.sprites.front_default`)
- [ ] เข้าใจกลไก Step 4: การทำงานของ `useEffect`, `setInterval` และ Cleanup Function
- [ ] กด "Call for Reinforcements!" แล้วโปเกมอนเพิ่มขึ้นในทีม Outside
- [ ] กด "Build Escape Pod!" แล้ว Progress Bar ขึ้นจาก 0% ถึง 100%
- [ ] Secret Room มองเห็น Pod และกดเรียก ยาน เข้ามาได้
- [ ] พานักโทษขึ้น Pod และกดส่งออกด้านนอกสำเร็จ
- [ ] เกิดเอฟเฟกต์ Confetti ฉลองชัยชนะในขั้นตอนสุดท้าย!
