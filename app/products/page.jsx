import ProductBox from '@/components/products/ProductBox'
import SortButtonGroup from '@/components/products/SortButtonGroup'
import RoundedBox from '@/error/RoundedBox'
import axios from 'axios'

export const metadata = {
  title: '제품 리스트 페이지',
  description: '넥스트 샵에서 판매중인 모든 상품을 볼 수 있는 페이지입니다',
}

const ProductsPage = async ({ searchParams }) => {
  //-----방어 로직 구현
  const resolved = await searchParams
  const sort = resolved.sort

  const response = await axios.get("http://localhost:8080/api/products")
  const productArray = response.data.data
  console.log({ productArray })
  debugger

  const copiedArray = [...productArray]

  sort && copiedArray.sort((a, b) => {
    switch (sort) {
      case "asc": return a.id - b.id
      case "desc": return b.id - a.id
      default:
        console.error("---- WRONG SORT:", { sort })
        return a.id - b.id
    }
  })


  return (
    <RoundedBox>
      <SortButtonGroup />
      {copiedArray.map((product) => <ProductBox key={product.id} product={product} />)}
    </RoundedBox>
  )
}

export default ProductsPage