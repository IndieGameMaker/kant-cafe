// useState: 값이 변경되면 화면을 부분 갱신하는 "상태" 변수를 만드는 함수
// Hook: React 프로세스 중간 가로채하는 기능 use____
import { useState } from "react";

export default function App() {
  // useState 문법
  // const [변수, 변수를 변경하는 함수명] = useState(초기값);
  const [count, setCount] = useState(0); // 선언 또는 정의

  return (
    <div className="m-3">
      {/* 현재 count 값 표시 */}
      <h1>카운트 : {count}</h1>
      {/* 버튼 클릭하면 setCount함수로 count 변수를 +1 => hook => 화면은 부분 갱신 */}
      <button
        className="cursor-pointer rounded border px-3 py-1 hover:bg-blue-500 mt-2"
        onClick={() => setCount(count + 1)}
      >
        +1 증가
      </button>
      <button
        className="cursor-pointer rounded border  px-3 py-1 hover:bg-blue-500 mt-2"
        onClick={() => setCount(count - 1)}
      >
        -1 감소
      </button>
    </div>
  );
}

// // 메뉴 데이터 가져오기
// import { menus } from "./data";
// // 메뉴 카드 컴포넌트
// import MenuCard from "./MenuCard";

// function App() {
//   return (
//     <div className="min-h-screen bg-stone-100 text-stone-800">
//       {/* 상단 헤더: 가게 이름과 페이지 제목 */}
//       <header className="bg-stone-900 px-6 py-5 text-white">
//         <div className="mx-auto max-w-5xl">
//           <p className="text-sm font-semibold tracking-widest text-amber-300">
//             KANT CAFE
//           </p>
//           <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
//         </div>
//       </header>

//       {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
//       <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
//         {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
//         <div className="lg:col-span-2">
//           {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
//           <section className="grid gap-4 sm:grid-cols-2">
//             {/* 메뉴 카드 1장 */}
//             {menus.map((menu) => (
//               <MenuCard key={menu.id} menu={menu} />
//             ))}
//             {/*
//               <MenuCard key=1 menu=menu1 />
//               <MenuCard key=2 menu=menu2 />
//               <MenuCard key=3 menu=menu3 />
//             */}
//           </section>
//         </div>

//         {/* 오른쪽 1칸: 장바구니 */}
//         <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
//           <h2 className="text-lg font-bold">장바구니</h2>
//           {/* 빈 장바구니 안내 */}
//           <p className="mt-2 text-stone-500">메뉴를 담아 보세요.</p>
//         </aside>
//       </main>
//     </div>
//   );
// }

// export default App;
