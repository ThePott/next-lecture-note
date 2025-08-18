"use client"

import RoundedBox from '@/error/RoundedBox'
import React from 'react'

const AdBannersError = ({error}) => {
  const errorMessage = error?.message ?? "알 수 없는 에러"
  return (
    <RoundedBox>{errorMessage}</RoundedBox>
  )
}

export default AdBannersError