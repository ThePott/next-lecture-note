import RefreshButtonGroup from '@/components/dashboard/RefreshButtonGroup';
import axios from 'axios';
import { unstable_cache } from 'next/cache';
import RoundedBox from "../../components/RoundedBox";
import { CustomError } from "../../error/errorClass";
import { handleSubmit } from '../actions/submit';
import Form from '@/components/dashboard/Form';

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

  return (
    <>
      <RoundedBox>Date now: {Date.now()}</RoundedBox>

      <RoundedBox>{JSON.stringify(userStatus)}</RoundedBox>

      <RoundedBox>{JSON.stringify(productStatus)}</RoundedBox>

      <RefreshButtonGroup />

      <Form />
    </>
  )
}

export default DashboardPage