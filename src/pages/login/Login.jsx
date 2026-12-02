
import React, { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import registerSchema from './register-schemas'

const Login = () => {
  const [isSubmit, setIsSubmit] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data) => {
    try {
      setIsSubmit(true)

      console.log(data)

      // Simulasi proses login
      await new Promise(resolve => setTimeout(resolve, 2000))

      console.log('Login berhasil')

    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmit(false)
    }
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

            {/* Email */}
            <label className="floating-label">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan email"
                autoComplete="email"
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
                autoComplete="current-password"
                className="input input-md"
                {...register('password')}
              />
            </label>

            {errors.password && (
              <p className="text-red-500 text-sm">
                {errors.password.message}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-dots loading-xs"></span>
              ) : (
                'Login'
              )}
            </button>

            {/* Reset Button */}
            <button
              type="reset"
              className="btn btn-outline w-full"
              disabled={isSubmit}
              onClick={() => reset()}
            >
              Reset
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default Login
