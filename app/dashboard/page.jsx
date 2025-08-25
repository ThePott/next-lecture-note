import axios from 'axios';
import { revalidateTag, unstable_cache } from 'next/cache';
import RoundedBox from "../../components/RoundedBox";
import { CustomError } from "../../error/errorClass";

const getDataOrThrow = async (url) => {
  try {
    const response = await axios.get(url)
    return response.data
  } catch (error) {
    const customError = new CustomError("API", error.message ?? "요청 실패")
    throw customError
  }
}

const DashboardPage = async () => {
  const cachedGetUserStatus = unstable_cache(
    async () => getDataOrThrow("http://localhost:8080/api/dashboard/user-status"),
    ["user-status"],
    { tags: ["user-status"], revalidate: 10 }
  )
  const cachedGetProductStatus = unstable_cache(
    async () => getDataOrThrow("http://localhost:8080/api/dashboard/product-status"),
    ["product-status"],
    { tags: ["product-status"], revalidate: 20 }
  )

  const userStatus = await cachedGetUserStatus()
  const productStatus = await cachedGetProductStatus()


  const refeshAll = async() => {
    "use server"
    revalidateTag("user-status")
    revalidateTag("product-status")
  }
  const refreshUserStatus = async () => {
    "use server"
    revalidateTag("user-status")
  }

  return (
    <>
      <RoundedBox>Date now: {Date.now()}</RoundedBox>

      <RoundedBox>{JSON.stringify(userStatus)}</RoundedBox>

      <RoundedBox>{JSON.stringify(productStatus)}</RoundedBox>

      <RoundedBox>
        <form action={refeshAll}>
          <button >전체 새로고침</button>
        </form>
      </RoundedBox>

      <RoundedBox>
        <form action={refreshUserStatus}>
          <button >유저 현황 새로고침</button>
        </form>
      </RoundedBox>
    </>
  )
}

export default DashboardPage