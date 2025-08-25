'use client'

import { handleSubmit } from '@/app/actions/submit'
import RoundedBox from '../RoundedBox'

const Form = () => {
  return (
    <RoundedBox>
      <form action={handleSubmit}>
        <RoundedBox>
          <label htmlFor="title">이름:</label>
          <input type='text' id='title' name="title" />
        </RoundedBox>
        <RoundedBox>
          <label htmlFor="description">설명:</label>
          <input type='text' id='description' name='description' />
        </RoundedBox>
        <button>상품 추가</button>
      </form>
    </RoundedBox>
  )
}

export default Form