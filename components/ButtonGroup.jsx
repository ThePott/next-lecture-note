"use client"

import RoundedBox from "./RoundedBox"

/**
 * 
 * @param {callbackInfoArray} (callback: callback function label: string)[]
 * @returns 
 */
const ButtonGroup = ({ callbackInfoArray }) => {
    return (
        <div className="flex gap-3 m-3">
            {callbackInfoArray.map((dict, index) => (
                <RoundedBox key={index} onClick={dict.callback}>{dict.label}</RoundedBox>
            ))}
        </div>
    )
}

export default ButtonGroup