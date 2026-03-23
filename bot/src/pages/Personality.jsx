import React from 'react'
import { useNavigate } from 'react-router-dom';

const Personality = (props) => {

  const chatbot = () => {
    console.log('Chatbot clicked');
  }

  const navigate = useNavigate() ;
  return (
    <div className='mt-[100px]'>

      <div className='relative w-screen h-90vh py-10 '>
      
      <div className='absolute z-[100] top-0 left-0  h-[700px] w-[50px] bg-white'>
       
       </div>
     <iframe className='fixed w-full top-0 h-full '
       src={import.meta.env.VITE_ABHIJEET} // Replace with the actual URL
       style={{ width: '100%', height: '90vh', border: 'none' }}
       title="Embedded Website"
     ></iframe>

     

      </div>
    </div>
  )
}

export default Personality ;