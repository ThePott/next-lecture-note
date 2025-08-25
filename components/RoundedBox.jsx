import React from 'react'

const RoundedBox = (props) => {
  const { children, hasNoMargin, ...rest } = props
  return (
    <div {...rest} className={`${hasNoMargin ? "" : "m-3"} p-3 border-1 border-amber-300 rounded-xl`}>
      {children}
    </div>
  )
}

export default RoundedBox