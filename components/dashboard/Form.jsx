'use client'

import { handleSubmit } from '@/app/actions/submit'
import RoundedBox from '../RoundedBox'
import { useActionState } from 'react'

const initialState = []

  const Form = () => {
  const [state, formAction, pending] = useActionState(handleSubmit, initialState)

  const titleErrorMessage = state?.find((el) => el.path.includes("title"))?.message
  const descriptionErrorMessage = state?.find((el) => el.path.includes("description"))?.message

  return (
    <RoundedBox>
      <form action={formAction}>
        <RoundedBox>
          <label htmlFor="title">이름:</label>
          <input type='text' id='title' name="title" />
          {titleErrorMessage && <p>{titleErrorMessage}</p>}
        </RoundedBox>
        <RoundedBox>
          <label htmlFor="description">설명:</label>
          <input type='text' id='description' name='description' />
          {descriptionErrorMessage && <p>{descriptionErrorMessage}</p>}
        </RoundedBox>
        <RoundedBox>
          <button disabled={pending}>상품 추가</button>
        </RoundedBox>
      </form>
    </RoundedBox>
  )
}

export default Form