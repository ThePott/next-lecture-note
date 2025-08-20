import RoundedBox from '@/components/RoundedBox'
import React from 'react'
import axios from "axios"
import { CustomError } from '@/error/errorClass'

const CategoriesPage = async () => {
  // const newError = new CustomError("테스트 에러", "카테고리 로딩 시 에러 강제 발생", "UI")
  // const newError = new CustomError("테스트 에러", "카테고리 로딩 시 에러 강제 발생", "API")
  // const newError = new CustomError("테스트 에러", "카테고리 로딩 시 에러 강제 발생", "SHUTDOWN")
  // const newError = new Error("커스텀 에러 아닌 에러")
  // throw newError

  const response = await axios.get("http://localhost:8080/api/categories")
  const categoryArray = response.data.data

  console.log("---- category loaded")
  return (
    <RoundedBox>
      {categoryArray.map((category) => <p key={category.id}>{category.label}</p>)}
    </RoundedBox>
  )
}

export default CategoriesPage