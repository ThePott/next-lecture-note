import { useRouter } from "next/navigation"
import { mapErrorNameToMessage } from "./errorClass"
import RoundedBox from "@/components/RoundedBox"

const ErrorBox = ({error, reset }) => {
  const router = useRouter()

  let errorDisplayMessage = mapErrorNameToMessage[error.name] ??  "알 수 없는 오류가 발생했습니다."
  let buttonLabel = "다시 시도"
  let buttonFunction = reset

  switch (error.name) {
    case "UI":
    case "API":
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

export default ErrorBox