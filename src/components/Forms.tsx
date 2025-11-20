import { memo } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import './Forms.css'
interface FormData {
  name: string
  email: string
  password: string
}

const Forms = memo(() => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>()
  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log(data)
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form__item">
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <p style={{ color: "red" }}>{errors.name.message}</p>
        )}
      </div>
      <div className="form__item">
        <label htmlFor="email">Email:</label>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          type="email"
          id="email"
          placeholder="Email"
        />
      </div>
      <div className="form__item">
        <label htmlFor="password">Password:</label>
        <input
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters long",
            },
          })}
          type="password"
          id="password"
          placeholder="Password"
        />
      </div>
      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>
    </form>
  )
})

export default Forms
