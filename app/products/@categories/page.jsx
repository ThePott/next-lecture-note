import RoundedBox from '@/error/RoundedBox'
import React from 'react'
import axios from "axios"
import { CustomError } from '@/error/errorClass'

const CategoriesPage = async () => {
    throw new CustomError("카테고리 에러", "카테고리 로딩 시 에러 강제 발생")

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