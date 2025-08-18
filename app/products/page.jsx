import ProductBox from '@/components/products/ProductBox'
import SortButtonGroup from '@/components/products/SortButtonGroup'
import AdBannersPage from './@adBanners/page'
import CategoriesPage from './@categories/page'
import axios from 'axios'
import RoundedBox from '@/error/RoundedBox'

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