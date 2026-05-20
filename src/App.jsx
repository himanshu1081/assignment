import './App.css'
import { Navbar } from './components/Navbar.jsx'
import { Form } from './components/Form.jsx'
import { Plan } from './components/Plan.jsx'
import { Payment } from './components/Payment.jsx'

import { IoMdArrowBack } from "react-icons/io"

function App() {

  return (
    <>
      <div className='bg-[#F2F2F2] min-h-screen w-full font-inter'>

        <Navbar />

        <div className='m-2 md:mx-10 lg:mx-20 p-2 flex flex-col items-center justify-center'>

          <div className='w-full flex gap-2 items-center justify-start text-sm p-2 text-black/50 cursor-pointer'>
            <span>
              <IoMdArrowBack />
            </span>

            <span>
              Back to plans
            </span>
          </div>

          <div className='flex flex-col lg:flex-row gap-4 w-full justify-center items-start'>

            <div className='w-full lg:w-[65%]'>
              <Form />
            </div>

            <div className='flex flex-col gap-4 w-full lg:w-[35%]'>

              <div className='w-full'>
                <Plan />
              </div>

              <div className='w-full'>
                <Payment />
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default App