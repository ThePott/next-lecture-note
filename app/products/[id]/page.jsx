import RoundedBox from '@/components/RoundedBox'
import axios from 'axios'
import {cache} from 'react';


const getProduct = async (id) =>  await axios.get(`http://localhost:8080/api/products/${id}`)
const cachedGetProduct = cache(getProduct);

export async function generateMetadata({ params }) {
  const { id } = await params

  try {
    const response = await cachedGetProduct(id)
    const data = response.data.data

    return {
      title: data.title,
      description: `${data.description}, 가격: ${data.price} 원`
    }
  } catch (error) {
    return {
      title: "제품 상세 페이지",
      description: "넥스트 샵에서 판매하는 제품의 상세 페이지입니다."
    }
  }
}


const SingleProducPage = async ({ params }) => {
  const { id } = await params
  const response = await cachedGetProduct(id)
  const data = response.data.data

  return (
    <RoundedBox>
      <p>
        ProductId: {id}
      </p>
      <p>{JSON.stringify(data)}</p>
    </RoundedBox>
  )
}

export default SingleProducPage