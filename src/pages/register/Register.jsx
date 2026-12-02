
import React, { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import registerSchema from './register-schemas'

const Register = () => {
  const [isSubmit, setIsSubmit]=useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async(data) => {
    setIsSubmit(true)
    console.log(data)

    await new Promise(resolve=> setTimeout(resolve,5000))
    setIsSubmit(false)
  }

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">

          <h2 className="card-title">
            Selamat Datang
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >

            {/* Full Name */}
            <label className="floating-label">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan nama"
                className="input input-md"
                {...register('name')}
              />
            </label>
            {errors.name && (
              <p className="text-red-500 text-sm">
                {errors.name.message}
              </p>
            )}

            {/* Email */}
            <label className="floating-label">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan email"
                className="input input-md"
                {...register('email')}
              />
            </label>
            {errors.email && (
              <p className="text-red-500 text-sm">
                {errors.email.message}
              </p>
            )}

            {/* Password */}
            <label className="floating-label">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan password"
                className="input input-md"
                {...register('password')}
              />
            </label>
            {errors.password && (
              <p className="text-red-500 text-sm">
                {errors.password.message}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isSubmit}
            >
              {
              isSubmit ? <span className="loading loading-dots loading-xs"></span> : "buat akun"
              }
            </button>

            <button
              type="reset"
              className="btn btn-outline w-full"
            >
              Reset
            </button>

          </form>

          <p>Silakan masuk</p>

        </div>
      </div>
    </div>
  )
}

export default Register
