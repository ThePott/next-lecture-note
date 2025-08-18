export class CustomError extends Error {
    /**
     * @param {string} name 
     * @param {string} message 
     * @param {"UI" | "API" | "SHUTDOWN"} code 
     */
    constructor(name, message, code) {
        const mushedMesseage = `${message}__|__${code}`
        super(mushedMesseage)
        this.name = name
    }
}