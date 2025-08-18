"use client"

import RoundedBox from '@/error/RoundedBox'
import React from 'react'
import { makeErrorMessage } from '@/error/errorUtils'

const CategoriesError = ({ error }) => {
  const errorMessage = makeErrorMessage(error)
  return (
    <RoundedBox>
      {errorMessage}
    </RoundedBox>
  )
}

export default CategoriesError