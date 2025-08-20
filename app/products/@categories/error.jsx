"use client"

import RoundedBox from '@/components/RoundedBox'
import { useRouter } from 'next/navigation'

const ErrorBox = ({
  errorDisplayMessage, buttonLabel, buttonFunction }) => {
  return (
    <RoundedBox>
      {errorDisplayMessage}
      {buttonLabel && buttonFunction &&
        <RoundedBox onClick={buttonFunction}>
          {buttonLabel}
        </RoundedBox>
      }
    </RoundedBox>
  )
}

const CategoriesError = ({ error, reset }) => {
  const router = useRouter()

  const [message, code] = error.message.split("__|__")
  const name = error.name

  let errorDisplayMessage = "알 수 없는 오류가 발생했습니다."
  let buttonLabel = "다시 시도"
  let buttonFunction = reset
  switch (code) {
    case "UI":
      errorDisplayMessage = `UI에 문제가 생겼습니다. 잠시 후 다시 시도해주세요.`
      break
    case "API":
      errorDisplayMessage = `요청에 문제가 생겼습니다. 잠시 후 다시 시도해주세요.`
      break
    case "SHUTDOWN":
      errorDisplayMessage = `서버에 문제가 생겼습니다. 메인 페이지로 이동합니다.`
      buttonLabel = "홈으로"
      buttonFunction = () => router.push("/")
      break
    default:
      buttonLabel = undefined
      buttonFunction = undefined
      break
  }

  console.error("---- ERROR LOG:", code, name, message)
  return (
    <ErrorBox
      errorDisplayMessage={errorDisplayMessage}
      buttonLabel={buttonLabel}
      buttonFunction={buttonFunction}
    />
  )
}

export default CategoriesError