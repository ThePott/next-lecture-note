"use client"

import RoundedBox from "@/error/RoundedBox"

const ProductsError = ({ error }) => {
  const errorMessage = error?.message ?? "알 수 없는 에러"
  return (
    <RoundedBox>
      <div>상품 리스트 에러</div>
      <div>{errorMessage}</div>
    </RoundedBox>
  )
}

export default ProductsError