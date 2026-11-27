import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import registerSchema from './register-schemas'

const register = () => {

  const {register,handleSubmit,formState:{errors}

}=useForm({
  resolver : zodResolver(registerSchema)
})

  return (
   <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">selamat datang</h2>
         
       

        <form onSubmit={handleSubmit(console.log)}className='space-y-5'>
          <label className="floating-label">
          <span>full name </span>
         <input type="text" placeholder="masukan nama nya " className="input input-md" {...register('name')}/>
          </label>

          <label className="floating-label">
          <span>Email </span>
         <input type="text" placeholder="masukan email nya " className="input input-md" />
         
         <label className="floating-label">
          <span>Password </span>
         <input type="text" placeholder="masukan pw nya " className="input input-md" />
          </label>
          </label>

          <button type="submit" className=" btn-primary" >
            buat akun and sekarang 
          </button>
        </form>


       <p>silhakan masuk</p>
         </div>
      </div>
    </div>
  )
}

export default register