// 메뉴 카드 컴포넌트(Component)
import type { Menu } from "./types";
// useState Hook 가져오기
import { useState } from "react";

// 이 컴포넌트가 받는 props 정의
type Props = {
  // 메뉴 정보
  menu: Menu;
};

export default function MenuCard({ menu }: Props) {
  // const [변수, 변수를 변경하는 함수명] = useState(초기값);
  const [count, setCount] = useState(0);

  // 카드 디자인
  // JSX(Javascript XML) 문법을 사용할 수 있는 tsx 확장자 일때 사용할 수 있다.
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      {/* 메뉴 그림 */}
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        {menu.category === "coffee" ? "☕️" : "🍵"}
      </div>
      {/* 메뉴 이름은 {name} 변수로 출력 */}
      <h2 className="text-xl font-bold">{menu.name}</h2>
      <p className="mt-2 text-stone-500">{menu.price.toLocaleString()}원</p>
      {/* 장바구니 담기 버튼 */}
      <button
        className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
        onClick={() => setCount((prev) => prev + 1)}
      >
        담기 (x{count})
      </button>
    </article>
  );
}
// Math.max
