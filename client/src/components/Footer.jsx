
import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  const [email, setEmail] = useState('')//email input state
  const [message, setMessage] = useState('')//feedback message to user
  const [isError, setIsError] = useState(false) // track error vs success
  const [loading, setLoading] = useState(false)//loading stae for button

  const handleSubscribe = async () => {
    if (!email) {
      setMessage('Please enter an email.')
      setIsError(true)
      return
    }

    setLoading(true)
    setMessage('')
    setIsError(false)

    try {
      const res = await fetch('http://localhost:3000/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setMessage(data.message || 'Subscribed successfully!')
        setIsError(false)
        setEmail('')
      } else {
        setMessage(data.message || 'Subscription failed.')
        setIsError(true)
      }
    } catch (err) {
      console.error(err)
      setMessage('Something went wrong. Please try again.')
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500 mt-20">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
        <div className="md:max-w-96">
          <img className="h-9" src={assets.logo} alt="logo"/>
          <p className="mt-6 text-sm">
            Experience the power of AI with MULTIMIND AI. <br />Transform your content creation with our suite of premium AI tools. Write articles, generate images, and enhance your workflow.
          </p>
        </div>

        <div className="flex-1 flex items-start md:justify-end gap-20">
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#">Home</a></li>
              <li><a href="#">About us</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Privacy policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
            <div className="text-sm space-y-2">
              <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
              <div className="flex items-center gap-2 pt-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-gray-500/30 placeholder-gray-500 focus:ring-2 ring-indigo-600 outline-none w-full max-w-64 h-9 rounded px-2"
                  disabled={loading}
                />
                <button
                  onClick={handleSubscribe}
                  className="bg-primary w-24 h-9 text-white rounded cursor-pointer"
                  disabled={loading}
                >
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {message && (
                <p className={`mt-2 text-sm ${isError ? 'text-red-600' : 'text-green-600'}`}>
                  {message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="pt-4 text-center text-xs md:text-sm pb-5">
        Copyright 2025 © khushipriya. All Right Reserved.
      </p>
    </footer>
  )
}

export default Footer
// footer component with company info and newsletter subscription form

