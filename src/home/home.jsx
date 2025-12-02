import { useState } from 'react'
import '../index.css'

function Home() {

    const [form, setForm] = useState({
        fName: '',
        lName: '',
        email: '',
        password: '',

    })

    const [error, setError] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target

        //update form safely

        setForm(prev => ({ ...prev, [name]: value }))

        //clear field error

        setError(prev => ({ ...prev, [name]: '' }))
    }

    const validate = () => {
        let temp = {}


        //first name
        if (!form.fName.trim()) {
            temp.fName = 'First Name cannot be  empty'
        } else if (form.fName.length === 1) {
            temp.fName = 'Name must have more than one characters'
        }

        //last name
        if (!form.lName.trim()) {
            temp.lName = 'Last Name cannot be  empty'
        } else if (form.lName.length === 1) {
            temp.lName = 'Name must have more than one characters'
        }

        //email

        if (!form.email.trim()) {
            temp.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {
            temp.email = 'Looks like  this is not an email'
        }

        //password

        if (!form.password.trim()) {
            temp.password = 'Please input a password'
        } else if (form.password.length < 8) {
            temp.password = 'Password must have 8 characters'
        }

        setError(temp)

        return Object.keys(temp).length === 0


    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (validate()) {
            alert(' Form submitted Successfully')

            setForm({ fName: '', lName: '', email: '', password: '' })

        }
    }

    return (
        <div
            className='container bg-[url(/assets/images/bg-intro-desktop.png)] min-h-screen bg-[hsl(0,100%,74%)] flex justify-center items-center px-[6%] gap-8 max-sm:flex-col'>

            <div
                className='text-white w-[400px] max-sm:w-full max-sm:text-center'>
                <h1
                    className='text-3xl font-bold mb-4'>Learn to code by watching others</h1>
                <p className='text-white opacity-90 text-[13px] font-light'>  See how experienced developers solve problems in real-time. Watching scripted tutorials is great, but understanding how developers think is invaluable.</p>
            </div>
            <div
                className='w-[400px] max-sm:w-full'>
                <div
                    className='bg-[hsl(248,32%,49%)] text-white text-[14px] text-center py-2.5 mb-4 rounded-lg shadow-lg shadow-[hsl(249,10%,26%)]'>
                    <p className=''><span className='font-bold'>Try it free 7 days</span>  <span
                        className='opacity-70'
                    >then $20/mo. thereafter</span> </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className='bg-white p-4 rounded-lg'>
                    <div
                    className='mb-4'>
                        
                        <div
                            className={`border-2 border-solid rounded-md flex justify-between items-center px-3 py-3 mb-1.5
                        ${error.fName ? 'border-[hsl(0,100%,74%)]' : 'border-[hsl(249,10%,26%,.4)]'

                                }`}>
                            <input
                                type="text"
                                placeholder=' First Name '
                                name='fName'
                                value={form.fName}
                                className='w-full outline-none'
                                onChange={handleChange}

                            />

                            <img src="/assets/images/icon-error.svg" alt="" 
                            className={`
                            ${error.fName ? 'inline-block' : 'hidden'}
                            `}/>

                        </div>

                        {error.fName && (
                            <p className='text-[hsl(0,100%,74%)] text-right text-[13px] italic'>{error.fName}</p>
                        )}
                    </div> 

                    <div 
                    className='mb-4'>
                        <div
                            className={`border-2  border-solid rounded-md flex justify-between items-center px-3 py-3 mb-1.5
                            ${error.lName ? 'border-[hsl(0,100%,74%)]' : 'border-[hsl(249,10%,26%,.4)] '}`}>
                            <input
                                
                                type="text"
                                placeholder='Last Name'
                                name='lName'
                                value={form.lName}
                                onChange={handleChange}
                                className='w-full outline-none' />

                            <img src="/assets/images/icon-error.svg" alt="" className={`
                                ${error.lName ? 'inline-block' : 'hidden'}
                                `}/>
                        </div>

                                {error.lName && (
                                    <p className='text-right text-[hsl(0,100%,74%)] text-[13px] italic'>{error.lName}</p>
                                )}
                        
                    </div>  

                    <div 
                    className='mb-4'>

                        <div
                            className={`border-2  border-solid rounded-md flex justify-between items-center px-3 py-3  mb-1.5
                            ${error.email ? 'border-[hsl(0,100%,74%)]' : 'border-[hsl(249,10%,26%,.4)]'}`}>
                            <input type="email"
                                placeholder='Email Address'
                                name='email'
                                onChange={handleChange}
                                value={form.email}
                                className='w-full outline-none' />

                            <img src="/assets/images/icon-error.svg" alt="" 
                            className={`
                            ${error.email ? 'inline-block' : 'hidden'}
                            `}/>
                        </div>

                        {error.email && (
                            <p className='text-[hsl(0,100%,74%)] text-right text-[13px] italic'>{error.email}</p>
                        )}
                    </div>

                    <div 
                    className='mb-4'>

                            <div
                                className={`border-2  border-solid rounded-md flex justify-between items-center px-3 py-3 mb-1
                                ${error.password ? 'border-[hsl(0,100%,74%)]' : 'border-[hsl(249,10%,26%,.4)]' }
                                `}>
                                <input 
                                type="password"
                                placeholder='Password'
                                name='password'
                                value={form.password}
                                onChange={handleChange}
                                className='w-full outline-none' />

                                <img src="/assets/images/icon-error.svg" alt="" 
                                className={`
                                    ${error.password ? 'inline-block' : 'hidden'}
                                `}/>
                            </div>

                            {error.password && (
                                <p className='text-right text-[hsl(0,100%,74%)] text-[13px] italic'>{error.password}</p>
                            )}
                    </div>

                    <button
                        type='submit'
                        className='bg-[hsl(154,59%,51%)] w-full uppercase py-3 rounded-lg text-white text-[1rem] cursor-pointer hover:bg-[hsl(154,59%,51%,.7)]'
                    >Claim your free trial</button>

                    <p
                        className='text-[hsl(249,10%,26%,.6)] text-[10px] text-center mt-3'
                    > By clicking the button, you are agreeing to our <span
                        className='text-[hsl(0,100%,74%)] font-semibold'>Terms and Services</span> </p>
                </form>
            </div>


        </div>
    )
}

export default Home