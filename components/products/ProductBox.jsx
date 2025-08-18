"use client"

const ProductBox = ({product}) => {
  return (
    <div className="border-1 border-amber-300">
      <p>id: {product.id}</p>
      <p>label: {product.label}</p>
    </div>
  )
}

export default ProductBox