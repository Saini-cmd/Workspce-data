import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {

  const [tip, setTip] = useState('') // State to store the tip message after form submission



  /* 
    Theory - React Hook Form:
    React Hook Form is a library for managing form state and validation in React.
    It simplifies form handling by reducing the amount of boilerplate code and improving performance.
    Key features:
      - `register`: Registers input fields and applies validation rules.
      - `handleSubmit`: Handles form submission and validation.
      - `reset`: Resets the form fields after submission.
      - `formState`: Provides information about the form's state (e.g., errors, isSubmitting).
  */

  const {
    register, // Registers input fields and applies validation rules
    handleSubmit, // Handles form submission and validation
    reset, // Resets the form fields after submission
    formState: { errors, isSubmitting, isSubmitted } // Tracks form state (errors, submission status)
  } = useForm({ mode: 'onChange' }) // Initialize React Hook Form with validation on change



  /*
    Theory - Connecting React to Express:
    React (frontend) communicates with Express (backend) using HTTP requests (e.g., POST, GET).
    In this code, the `onSubmit` function sends a POST request to the Express server with form data.
    The server processes the data and sends a response, which is then handled in the frontend.
  */

  const onSubmit = async (data) => {

    // Send a POST request to the Express server with form data
    let reply = await fetch('http://localhost:5000/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // Set content type to JSON
      body: JSON.stringify(data) // Convert form data to JSON
    })

    // Get the response message from the server
    let mssg = await reply.text()

    // Handle the server's response
    if (mssg === 'no') {
      setTip('This user is blocked on this website.') // Set tip message for blocked user
      console.log('No data') // Log to console for debugging
      reset() // Reset the form fields
    } else {
      setTip('Sign Up successful !!') // Set tip message for successful sign-up
      console.log(data) // Log form data to console for debugging
      reset() // Reset the form fields
    }

  }



  return (
    <>
      <div className="main">

        <div className="box">

          <div className="top">Sign Up</div>

          {/* Form with `handleSubmit` to trigger `onSubmit` on submission */}
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* First Name Field */}
            <div className="row">

              <div className='field'>

                <input
                  placeholder=''
                  type="text"
                  className='space'
                  {...register('fname', { // Register the 'fname' field with validation rules
                    required: { value: true, message: '* First name is required !!' }, // Required field
                    minLength: { value: 2, message: '* First name must be at least 2 characters long.' }, // Min length
                    maxLength: { value: 30, message: '* First name cannot exceed 50 characters.' }, // Max length
                    pattern: { // Regex pattern for validation
                      value: /^[a-zA-Z]+$/,
                      message: '* First name can only contain uppercase and lowercase letters (A-Z, a-z).'
                    }
                  })}
                />

                <div className='label'>First Name</div>

                {/* Display validation error message if 'fname' field has errors */}
                {errors.fname && <div className='mssg'>{errors.fname.message}</div>}

              </div>



              {/* Last Name Field */}
              <div className='field'>

                <input
                  placeholder=''
                  type="text"
                  className='space'
                  {...register('lname', { // Register the 'lname' field with validation rules
                    required: { value: true, message: '* Last name is required !!' }, // Required field
                    minLength: { value: 2, message: '* Last name must be at least 2 characters long.' }, // Min length
                    maxLength: { value: 30, message: '* Last name cannot exceed 50 characters.' }, // Max length
                    pattern: { // Regex pattern for validation
                      value: /^[a-zA-Z]+$/,
                      message: '* Last name can only contain uppercase and lowercase letters (A-Z, a-z).'
                    }
                  })}
                />

                <div className="label">Last Name</div>

                {/* Display validation error message if 'lname' field has errors */}
                {errors.lname && <div className='mssg'>{errors.lname.message}</div>}

              </div>

            </div>



            {/* Email and Phone Number Fields */}
            <div className="row">

              <div className='field'>

                <input
                  placeholder=''
                  type="email"
                  className='space'
                  {...register('email', { // Register the 'email' field with validation rules
                    required: { value: true, message: '* Email address is required !!' }, // Required field
                    pattern: { // Regex pattern for validation
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "* Enter a valid email address."
                    }
                  })}
                />

                <div className="label">Email Address</div>

                {/* Display validation error message if 'email' field has errors */}
                {errors.email && <div className='mssg'>{errors.email.message}</div>}

              </div>



              <div className='field'>

                <input
                  placeholder=''
                  type="tel"
                  className='space'
                  {...register('phone', { // Register the 'phone' field with validation rules
                    required: { value: true, message: '* Phone number is required !!' }, // Required field
                    pattern: { // Regex pattern for validation
                      value: /^[789]\d{9}$/,
                      message: "* Phone number must be a valid 10-digit Indian phone number, starting with 7, 8, or 9."
                    }
                  })}
                />

                <div className="label">Phone Number</div>

                {/* Display validation error message if 'phone' field has errors */}
                {errors.phone && <div className='mssg'>{errors.phone.message}</div>}

              </div>

            </div>



            {/* Username Field */}
            <div className='field'>

              <input
                placeholder=''
                type="text"
                className='space'
                {...register('uname', { // Register the 'uname' field with validation rules
                  required: { value: true, message: '* Username is required !!' }, // Required field
                  minLength: { value: 3, message: '* Username must be at least 3 characters long.' }, // Min length
                  pattern: { // Regex pattern for validation
                    value: /^[A-Za-z]+$|^[A-Za-z0-9_]+$/,
                    message: "* Username can only contain letters (A-Z, a-z) or letters with numbers (A-Z, a-z, 0-9) and underscores (_)."
                  }
                })}
              />

              <div className="label">Username</div>

              {/* Display validation error message if 'uname' field has errors */}
              {errors.uname && <div className='mssg'>{errors.uname.message}</div>}

            </div>



            {/* Password Field */}
            <div className='field'>

              <input
                placeholder=''
                type="password"
                className='space'
                {...register('pass', { // Register the 'pass' field with validation rules
                  required: { value: true, message: '* Password is required !!' }, // Required field
                  pattern: { // Regex pattern for validation
                    value: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/,
                    message: "* Password must be at least 8 characters long and contain at least one uppercase letter, one number, and one special character."
                  }
                })}
              />

              <div className="label">Password</div>

              {/* Display validation error message if 'pass' field has errors */}
              {errors.pass && <div className='mssg'>{errors.pass.message}</div>}

            </div>



            {/* Submit Button */}
            <input
              disabled={isSubmitting} // Disable button while form is submitting
              type="submit"
              value='Sign Up'
              className='btn'
            />

          </form>



          {/* Display tip message after form submission */}
          {isSubmitted && <div className='txt'>{tip}</div>}

        </div>

      </div>
    </>
  )
}

export default App
