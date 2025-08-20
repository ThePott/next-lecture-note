"use client"

import ErrorBox from "@/error/ErrorBox"

const ProductsError = ({ error, reset }) => {
  return (
    <ErrorBox error={error} reset={reset} />
  )
}

export default ProductsError