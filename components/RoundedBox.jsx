import React from 'react'

const RoundedBox = (props) => {
  const { children, ...rest } = props
  return (
    <div {...rest} className='m-3 p-3 border-1 border-amber-300 rounded-xl'>
      {children}
    </div>
  )
}

export default RoundedBox