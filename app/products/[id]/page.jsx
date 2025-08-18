import { getOneProduct } from '@/service/jsonplaceholderApi'

const SingleProducPage = async ({ params }) => {
  const resolved = await params
  const { id } = resolved
  
  const numberId = Number(id)
  const result = await getOneProduct(numberId)

  return (
    <div className="p-3 border-1 border-amber-300">
      <p>
        ProductId: {id}
      </p>
      <p>{JSON.stringify(result)}</p>
    </div>
  )
}

export default SingleProducPage