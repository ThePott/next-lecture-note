// * @param {"NotFound" | "InvalidRequest" | "Unauthorized" | "Unknown"} name 
export class CustomError extends Error {
    /**
     * 
     * @param {string} name 
     * @param {string} message 
     * @param {"UI" | "API" | "SHUTDOWN"} code 
     */
    constructor(name, message, code) {
        console.log({ name, message })
        super(message)
        this.name = name
        this.code = code
    }
}