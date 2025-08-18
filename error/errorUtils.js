export const makeErrorMessage = (error) => {
    return `${error?.name ?? "에러"}: ${error?.message ?? "알 수 없는 에러"}`
}