"use client"

const ProductBox = ({product}) => {
  return (
    <div className="border-1 border-amber-300">
      <p>id: {product.id}</p>
      <p>title: {product.title}</p>
    </div>
  )
}

export default ProductBox