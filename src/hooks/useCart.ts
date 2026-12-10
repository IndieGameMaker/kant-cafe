// useState, useEffect
import { useState, useEffect } from "react";
import type { CartItem, Menu } from "../types";

// 장바구니 로딩
const KANT_CART: string = "kant-cart";

function loadCart(): CartItem[] {
  const savedCart = localStorage.getItem(KANT_CART);
  return savedCart ? JSON.parse(savedCart) : [];
}

// 장바구니 커스텀 훅
export function useCart() {
  // 장바구니 상태 초기화
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  // 카트 변경시 저장기능
  useEffect(() => {
    try {
      // 배열객체 => JSON 문자열 변경 => 저장 (웹브라우저의 저장공간(SandBox 영역))
      localStorage.setItem(KANT_CART, JSON.stringify(cart));
    } catch (e) {
      console.warn("저장 실패", e);
    }
  }, [cart]);

  // 메뉴 추가 기능
}
