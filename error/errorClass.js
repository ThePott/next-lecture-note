export const mapErrorNameToMessage = {
    UI: "UI에 문제가 생겼습니다. 잠시 후 다시 시도해주세요.",
    API: "요청에 문제가 생겼습니다. 잠시 후 다시 시도해주세요.",
    SHUTDOWN: "서버에 문제가 생겼습니다. 메인 페이지로 이동합니다.",
}

export class CustomError extends Error {
    /**
     * @param {"UI" | "API" | "SHUTDOWN"} code 
     * @param {string} message 
     */
    constructor(code, message) {
        super(message)
        this.name = code
    }
}