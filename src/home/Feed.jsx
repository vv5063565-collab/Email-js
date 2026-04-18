import React, { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser';
import { toast, ToastContainer } from 'react-toastify';
const Feed = () => {
    const [popUp, setPopUp] = useState(false)
    useEffect(() => {
        document.body.style.overflow = popUp ? "hidden" : "auto"
    }, [popUp])
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_6dtghgs', 'template_roitccu', form.current, {
                publicKey: 'shv9vdcuX4ffNSoZd',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                    toast.success("Form Sumited")

                },
                (error) => {
                    console.log('FAILED...', error.text);
                    toast.error(error.text)
                },
            );
        setTimeout(() => {
            setPopUp(false)
        }, 2000)
    };
    return (
        <section className='max-w-390 mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-10'>
            <ToastContainer />
            <div className='w-62 h-20 '>
                <svg width="189" height="8" viewBox="0 0 189 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" width="188" height="8" fill="#01C8FF" />
                    <rect width="166" height="8" fill="#2C49FE" />
                </svg>
                <p className='text-3xl sm:text-4xl md:text-5xl font-semibold'>New Posts</p>
            </div>
            <div className='w-full max-w-332.5 h-auto lg:h-290 shadow-2xl rounded-2xl px-4 sm:px-6 md:px-9 py-5 md:py-7.5 space-y-6'>

                <div className="flex flex-col lg:flex-row gap-6 lg:gap-15">

                    <div class="flex-1 p-5">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <img src="/assets/images/png/Ellipse 17.png" class="w-20 h-20 rounded-full" />
                            <div>
                                <h2 class="font-semibold text-2xl">Username</h2>
                                <p class="text-base text-gray-500">Post event name</p>
                            </div>
                        </div>

                        <h3 class="font-semibold text-2xl mb-2">
                            Fusce adipiscing nunc et tellus eu, tristique sodales sit aliquet.
                        </h3>
                        <span className='mb-3 flex'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g opacity="0.6">
                                    <path d="M7 11H9V13H7V11ZM7 15H9V17H7V15ZM11 11H13V13H11V11ZM11 15H13V17H11V15ZM15 11H17V13H15V11ZM15 15H17V17H15V15Z" fill="black" />
                                    <path d="M5 22H19C20.103 22 21 21.103 21 20V6C21 4.897 20.103 4 19 4H17V2H15V4H9V2H7V4H5C3.897 4 3 4.897 3 6V20C3 21.103 3.897 22 5 22ZM19 8L19.001 20H5V8H19Z" fill="black" />
                                </g>
                            </svg>
                            <p class="text-sm text-gray-400 mt-0.5">10/02/2022</p>
                        </span>
                        <p class="text-gray-600 text-base leading-relaxed">
                            Dictumst vulputate eget quisque iaculis hendrerit quis ut fringilla. Senectus gravida sed interdum pretium at quam morbi. Nunc, libero nam cursus sem faucibus urna. Hendrerit vulputate in duis donec sit. Ut vitae dolor fringilla urna eget aliquet.
                        </p>
                        <br />
                        <p className='text-gray-600 text-base leading-relaxed'>
                            Sed interdum pretium at quam morbi. Nunc, libero nam cursus sem faucibus urna. Hendrerit vulputate in duis donec sit. Ut vitae dolor fringilla urna eget aliquet.
                        </p>

                        <div class="flex items-center gap-6 mt-4 text-gray-500 text-sm ">
                            <div class="flex items-center gap-1 cursor-pointer">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.5 4C4.4625 4 2 6.4625 2 9.5C2 15 8.5 20 12 21.163C15.5 20 22 15 22 9.5C22 6.4625 19.5375 4 16.5 4C14.64 4 12.995 4.9235 12 6.337C11.4928 5.6146 10.8191 5.02505 10.0358 4.61824C9.25245 4.21144 8.38265 3.99938 7.5 4Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <span>10</span>
                            </div>
                            <div class="flex items-center gap-1 cursor-pointer">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_34717_1989)">
                                        <path d="M6.75018 9.75C5.92049 9.75 5.25018 10.4203 5.25018 11.25C5.25018 12.0797 5.92049 12.75 6.75018 12.75C7.57987 12.75 8.25018 12.0797 8.25018 11.25C8.25018 10.4203 7.57987 9.75 6.75018 9.75ZM12.0002 9.75C11.1705 9.75 10.5002 10.4203 10.5002 11.25C10.5002 12.0797 11.1705 12.75 12.0002 12.75C12.8299 12.75 13.5002 12.0797 13.5002 11.25C13.5002 10.4203 12.8299 9.75 12.0002 9.75ZM17.2502 9.75C16.4205 9.75 15.7502 10.4203 15.7502 11.25C15.7502 12.0797 16.4205 12.75 17.2502 12.75C18.0799 12.75 18.7502 12.0797 18.7502 11.25C18.7502 10.4203 18.0799 9.75 17.2502 9.75ZM12.0002 1.5C5.37206 1.5 0.000181322 5.86406 0.000181322 11.25C0.000181322 13.4812 0.932994 15.525 2.47987 17.1703C1.78143 19.0172 0.328306 20.5828 0.304869 20.6016C-0.00450618 20.9297 -0.0888812 21.4078 0.0892438 21.8203C0.267369 22.2328 0.675181 22.5 1.12518 22.5C4.00799 22.5 6.28143 21.2953 7.64549 20.3297C9.00018 20.7563 10.4627 21 12.0002 21C18.6283 21 24.0002 16.6359 24.0002 11.25C24.0002 5.86406 18.6283 1.5 12.0002 1.5ZM12.0002 18.75C10.7486 18.75 9.51112 18.5578 8.32518 18.1828L7.26112 17.8453L6.34706 18.4922C5.67674 18.9656 4.75799 19.4953 3.65174 19.8516C3.99393 19.2844 4.32674 18.6469 4.58456 17.9672L5.08143 16.65L4.11581 15.6281C3.26737 14.7234 2.25018 13.2281 2.25018 11.25C2.25018 7.11563 6.62362 3.75 12.0002 3.75C17.3767 3.75 21.7502 7.11563 21.7502 11.25C21.7502 15.3844 17.3767 18.75 12.0002 18.75Z" fill="black" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_34717_1989">
                                            <rect width="24" height="24" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <span>3</span>
                            </div>
                        </div>
                    </div>
                    {/* Images */}
                    <div className="grid grid-cols-2 gap-3 w-full lg:w-157">
                        <img src="/assets/images/png/Rectangle 82.png" class="rounded-lg object-cover w-full h-55 " />
                        <img src="/assets/images/png/Rectangle 83.png" class="rounded-lg object-cover h-49 w-full" />
                        <img src="/assets/images/png/Rectangle 84.png" class="rounded-lg object-cover h-50 w-full" />

                        <div class="relative">
                            <img src="/assets/images/png/Rectangle 85.png" class="rounded-lg object-cover h-58 w-full" />
                            <div class="absolute bottom-6 right-4 bg-white text-gray-700 px-5 py-5 rounded-lg shadow-md text-sm font-semibold">
                                <div class="text-lg leading-none">+15</div>
                                <div class="text-xs text-gray-500">more</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 border rounded-2xl sm:rounded-full p-3">
                    <img src="/assets/images/png/Ellipse 18.png" class="w-13 h-13 rounded-full" />
                    <input
                        type="text"
                        placeholder="Write your comment here..."
                        class="flex-1 px-4 py-2 text-sm " />
                    <button onClick={() => setPopUp(!popUp)} className="bg-blue-500 text-white  w-full sm:w-50 h-14 rounded-full text-xl font-semibold cursor-pointer">
                        Post Comment
                    </button>
                </div>
                <form ref={form} onSubmit={sendEmail}  >
                    {popUp && (
                        <div className={`${popUp ? "opacity-100" : "opacity-0"}`} onClick={(e) => {
                            if (e.target === e.currentTarget) {
                                setPopUp(false);
                            }
                        }} className={`fixed inset-0 flex items-center justify-center z-50 ${popUp ? "bg-black/40  opacity-100 " : " opacity-0 "}`}>
                            {/* Box */}
                            <div className="bg-white w-[95%] sm:w-[80%] lg:w-225 p-4 sm:p-6 rounded-2xl shadow-lg">
                                <div className={`flex mx-auto bg-white justify-between w-full duration-300 transition-all `}>
                                    <h2 className="text-4xl font-semibold mb-4">Create Post</h2>
                                    <button onClick={() => setPopUp(false)} className='flex text-2xl cursor-pointer'>⛌</button>
                                </div>
                                <div className='flex mb-4 gap-3'>
                                    <input type="text" placeholder="Post title will be here..."
                                        className="w-full h-15 border text-xl px-5 rounded-full " name='user_title' />
                                    <select name='user_select' class="px-4 py-2 border rounded-full text-gray-600 ">
                                        <option>Select Event</option>
                                        <option>Music Event</option>
                                        <option>Tech Event</option>
                                        <option>Sports Event</option>
                                    </select>
                                </div>
                                <textarea
                                    placeholder="Post description will be here..." name='user_message'
                                    className="w-full text-xl h-60 border p-3 rounded-xl mb-3">
                                </textarea>
                                <div className="flex justify-between items-center">
                                    <button className="bg-gray-200 text-xl font-medium text-[#505050] px-6 py-3 rounded-full">
                                        Select Photos
                                    </button>

                                    <div className="space-x-2">
                                        <button type='submit' className="bg-blue-500 text-xl font-semibold text-white px-6 py-3 rounded-full">
                                            Create Post
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    )}
                </form>

                <div class="space-y-4">
                    {/* Comment 1 */}
                    <div class="flex gap-3 bg-gray-100 p-3 rounded-lg">
                        <img src="/assets/images/png/Ellipse 18.png" class="w-8 h-8 rounded-full" />
                        <div class="flex-1">
                            <h4 class="font-semibold text-[16px]">Username</h4>
                            <p class="text-sm text-gray-600">
                                Dictumst vulputate eget quisque iaculis hendrerit quis ut fringilla.
                            </p>

                        </div>
                    </div>
                    <button class=" mt-1 flex cursor-pointer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.6">
                                <path d="M21.5 6C21.5 6.24493 21.41 6.48134 21.2473 6.66437C21.0845 6.84741 20.8603 6.96434 20.617 6.993L20.5 7H19.655L18.424 19.52C18.357 20.1994 18.0397 20.8295 17.5338 21.2879C17.0279 21.7462 16.3697 22.0001 15.687 22H8.313C7.63035 22.0001 6.97207 21.7462 6.4662 21.2879C5.96033 20.8295 5.64302 20.1994 5.576 19.52L4.345 7H3.5C3.23478 7 2.98043 6.89464 2.79289 6.70711C2.60536 6.51957 2.5 6.26522 2.5 6C2.5 5.73478 2.60536 5.48043 2.79289 5.29289C2.98043 5.10536 3.23478 5 3.5 5H8.5C8.5 4.54037 8.59053 4.08525 8.76642 3.66061C8.94231 3.23597 9.20012 2.85013 9.52513 2.52513C9.85013 2.20012 10.236 1.94231 10.6606 1.76642C11.0852 1.59053 11.5404 1.5 12 1.5C12.4596 1.5 12.9148 1.59053 13.3394 1.76642C13.764 1.94231 14.1499 2.20012 14.4749 2.52513C14.7999 2.85013 15.0577 3.23597 15.2336 3.66061C15.4095 4.08525 15.5 4.54037 15.5 5H20.5C20.7652 5 21.0196 5.10536 21.2071 5.29289C21.3946 5.48043 21.5 5.73478 21.5 6ZM14.25 9.25C14.0688 9.25001 13.8937 9.31564 13.7571 9.43477C13.6205 9.55389 13.5316 9.71845 13.507 9.898L13.5 10V17L13.507 17.102C13.5317 17.2815 13.6206 17.446 13.7571 17.5651C13.8937 17.6842 14.0688 17.7498 14.25 17.7498C14.4312 17.7498 14.6063 17.6842 14.7429 17.5651C14.8794 17.446 14.9683 17.2815 14.993 17.102L15 17V10L14.993 9.898C14.9684 9.71845 14.8795 9.55389 14.7429 9.43477C14.6063 9.31564 14.4312 9.25001 14.25 9.25ZM9.75 9.25C9.56876 9.25001 9.39366 9.31564 9.25707 9.43477C9.12048 9.55389 9.03165 9.71845 9.007 9.898L9 10V17L9.007 17.102C9.0317 17.2815 9.12055 17.446 9.25714 17.5651C9.39372 17.6842 9.5688 17.7498 9.75 17.7498C9.9312 17.7498 10.1063 17.6842 10.2429 17.5651C10.3794 17.446 10.4683 17.2815 10.493 17.102L10.5 17V10L10.493 9.898C10.4684 9.71845 10.3795 9.55389 10.2429 9.43477C10.1063 9.31564 9.93124 9.25001 9.75 9.25ZM12 3.5C11.6022 3.5 11.2206 3.65804 10.9393 3.93934C10.658 4.22064 10.5 4.60218 10.5 5H13.5C13.5 4.60218 13.342 4.22064 13.0607 3.93934C12.7794 3.65804 12.3978 3.5 12 3.5Z" fill="black" />
                            </g>
                        </svg>
                        <p className='text-[16px] text-gray-400 px-3'>Remove Comment</p>
                    </button>

                    {/* Comment 2 */}
                    <div class="flex gap-3 bg-gray-100 p-3 rounded-lg">
                        <img src="/assets/images/png/Ellipse 19.png" class="w-8 h-8 rounded-full" />
                        <div class="flex-1">
                            <h4 class="font-semibold text-[16px]">Username</h4>
                            <p class="text-sm text-gray-600">
                                Another sample comment here.
                            </p>
                        </div>
                    </div>
                    <button class=" mt-1 flex cursor-pointer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.6">
                                <path d="M21.5 6C21.5 6.24493 21.41 6.48134 21.2473 6.66437C21.0845 6.84741 20.8603 6.96434 20.617 6.993L20.5 7H19.655L18.424 19.52C18.357 20.1994 18.0397 20.8295 17.5338 21.2879C17.0279 21.7462 16.3697 22.0001 15.687 22H8.313C7.63035 22.0001 6.97207 21.7462 6.4662 21.2879C5.96033 20.8295 5.64302 20.1994 5.576 19.52L4.345 7H3.5C3.23478 7 2.98043 6.89464 2.79289 6.70711C2.60536 6.51957 2.5 6.26522 2.5 6C2.5 5.73478 2.60536 5.48043 2.79289 5.29289C2.98043 5.10536 3.23478 5 3.5 5H8.5C8.5 4.54037 8.59053 4.08525 8.76642 3.66061C8.94231 3.23597 9.20012 2.85013 9.52513 2.52513C9.85013 2.20012 10.236 1.94231 10.6606 1.76642C11.0852 1.59053 11.5404 1.5 12 1.5C12.4596 1.5 12.9148 1.59053 13.3394 1.76642C13.764 1.94231 14.1499 2.20012 14.4749 2.52513C14.7999 2.85013 15.0577 3.23597 15.2336 3.66061C15.4095 4.08525 15.5 4.54037 15.5 5H20.5C20.7652 5 21.0196 5.10536 21.2071 5.29289C21.3946 5.48043 21.5 5.73478 21.5 6ZM14.25 9.25C14.0688 9.25001 13.8937 9.31564 13.7571 9.43477C13.6205 9.55389 13.5316 9.71845 13.507 9.898L13.5 10V17L13.507 17.102C13.5317 17.2815 13.6206 17.446 13.7571 17.5651C13.8937 17.6842 14.0688 17.7498 14.25 17.7498C14.4312 17.7498 14.6063 17.6842 14.7429 17.5651C14.8794 17.446 14.9683 17.2815 14.993 17.102L15 17V10L14.993 9.898C14.9684 9.71845 14.8795 9.55389 14.7429 9.43477C14.6063 9.31564 14.4312 9.25001 14.25 9.25ZM9.75 9.25C9.56876 9.25001 9.39366 9.31564 9.25707 9.43477C9.12048 9.55389 9.03165 9.71845 9.007 9.898L9 10V17L9.007 17.102C9.0317 17.2815 9.12055 17.446 9.25714 17.5651C9.39372 17.6842 9.5688 17.7498 9.75 17.7498C9.9312 17.7498 10.1063 17.6842 10.2429 17.5651C10.3794 17.446 10.4683 17.2815 10.493 17.102L10.5 17V10L10.493 9.898C10.4684 9.71845 10.3795 9.55389 10.2429 9.43477C10.1063 9.31564 9.93124 9.25001 9.75 9.25ZM12 3.5C11.6022 3.5 11.2206 3.65804 10.9393 3.93934C10.658 4.22064 10.5 4.60218 10.5 5H13.5C13.5 4.60218 13.342 4.22064 13.0607 3.93934C12.7794 3.65804 12.3978 3.5 12 3.5Z" fill="black" />
                            </g>
                        </svg>
                        <p className='text-[16px] text-gray-400 px-3'>Remove Comment</p>
                    </button>
                    {/* Comment 3 */}
                    <div class="flex gap-3 bg-gray-100 p-3 rounded-lg">
                        <img src="/assets/images/png/Ellipse 20.png" class="w-8 h-8 rounded-full" />
                        <div class="flex-1">
                            <h4 class="font-semibold text-[16px]">Username</h4>
                            <p class="text-sm text-gray-600">
                                Another sample comment here.
                            </p>
                        </div>
                    </div>
                    <button class=" mt-1 flex cursor-pointer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.6">
                                <path d="M21.5 6C21.5 6.24493 21.41 6.48134 21.2473 6.66437C21.0845 6.84741 20.8603 6.96434 20.617 6.993L20.5 7H19.655L18.424 19.52C18.357 20.1994 18.0397 20.8295 17.5338 21.2879C17.0279 21.7462 16.3697 22.0001 15.687 22H8.313C7.63035 22.0001 6.97207 21.7462 6.4662 21.2879C5.96033 20.8295 5.64302 20.1994 5.576 19.52L4.345 7H3.5C3.23478 7 2.98043 6.89464 2.79289 6.70711C2.60536 6.51957 2.5 6.26522 2.5 6C2.5 5.73478 2.60536 5.48043 2.79289 5.29289C2.98043 5.10536 3.23478 5 3.5 5H8.5C8.5 4.54037 8.59053 4.08525 8.76642 3.66061C8.94231 3.23597 9.20012 2.85013 9.52513 2.52513C9.85013 2.20012 10.236 1.94231 10.6606 1.76642C11.0852 1.59053 11.5404 1.5 12 1.5C12.4596 1.5 12.9148 1.59053 13.3394 1.76642C13.764 1.94231 14.1499 2.20012 14.4749 2.52513C14.7999 2.85013 15.0577 3.23597 15.2336 3.66061C15.4095 4.08525 15.5 4.54037 15.5 5H20.5C20.7652 5 21.0196 5.10536 21.2071 5.29289C21.3946 5.48043 21.5 5.73478 21.5 6ZM14.25 9.25C14.0688 9.25001 13.8937 9.31564 13.7571 9.43477C13.6205 9.55389 13.5316 9.71845 13.507 9.898L13.5 10V17L13.507 17.102C13.5317 17.2815 13.6206 17.446 13.7571 17.5651C13.8937 17.6842 14.0688 17.7498 14.25 17.7498C14.4312 17.7498 14.6063 17.6842 14.7429 17.5651C14.8794 17.446 14.9683 17.2815 14.993 17.102L15 17V10L14.993 9.898C14.9684 9.71845 14.8795 9.55389 14.7429 9.43477C14.6063 9.31564 14.4312 9.25001 14.25 9.25ZM9.75 9.25C9.56876 9.25001 9.39366 9.31564 9.25707 9.43477C9.12048 9.55389 9.03165 9.71845 9.007 9.898L9 10V17L9.007 17.102C9.0317 17.2815 9.12055 17.446 9.25714 17.5651C9.39372 17.6842 9.5688 17.7498 9.75 17.7498C9.9312 17.7498 10.1063 17.6842 10.2429 17.5651C10.3794 17.446 10.4683 17.2815 10.493 17.102L10.5 17V10L10.493 9.898C10.4684 9.71845 10.3795 9.55389 10.2429 9.43477C10.1063 9.31564 9.93124 9.25001 9.75 9.25ZM12 3.5C11.6022 3.5 11.2206 3.65804 10.9393 3.93934C10.658 4.22064 10.5 4.60218 10.5 5H13.5C13.5 4.60218 13.342 4.22064 13.0607 3.93934C12.7794 3.65804 12.3978 3.5 12 3.5Z" fill="black" />
                            </g>
                        </svg>
                        <p className='text-[16px] text-gray-400 px-3'>Remove Comment</p>
                    </button>
                </div>
            </div>
        </section>
    )
}
export default Feed