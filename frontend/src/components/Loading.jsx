import React from 'react'
import { ThreeDot } from 'react-loading-indicators'
const Loading = () => {
  return (
    <div className='min-h-screen flex items-center justify-center'>
            <ThreeDot
                variant="pulsate"
                color="#B69A80"
                size="medium"
            />
      
    </div>
  )
}

export default Loading
