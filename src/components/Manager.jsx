import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid';

const Manger = () => {
  const eyeref = useRef()
  const passwordRef = useRef()
  const [form, setForm] = useState({ site: '', username: '', password: '' })
  const [passwordArray, setPasswordArray] = useState([])

  useEffect(() => {
    let passwords = localStorage.getItem('passwords')
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }
  }, [])


  // eye icon logic
  const showPassword = () => {
    passwordRef.current.type = 'text'
    if (eyeref.current.src.includes('icons/eyecross.png')) {
      eyeref.current.src = 'icons/eye.png'
      passwordRef.current.type = 'password'
    }

    else {
      eyeref.current.src = 'icons/eyecross.png'
      passwordRef.current.type = 'text'
    }
  }

  // Saving the Password
  const savePassword = () => {

    if(form.site.length>0 && form.username.length>0 && form.password.length>0){
      setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
      localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
      setForm({ site: '', username: '', password: '' })
      console.log([...passwordArray, form])
      toast('Password Saved', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    else{
      toast('Error : Form should not be Empty', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  }

  // Editing The Password
  const editPassword = (id) => {
    console.log("Editing with ID - " + id)
    setForm(passwordArray.filter(item => item.id === id)[0])
    setPasswordArray(passwordArray.filter(item => item.id !== id))
  }

  // Deleting The Password
  const deletePassword = (id) => {
    let c = confirm("Do you want to delete the Password ?")
    console.log("Deleting with ID - " + id)
    if (c) {
      setPasswordArray(passwordArray.filter(item => item.id !== id))
      localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
    }
    toast('Password Deleted', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: [e.target.value] })
  }

  // Copying Text To ClipBoard
  const copyText = (text) => {
    toast('Copied to Clipboard', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text)
  }


  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div></div>

      <div className='md:mx-auto md:px-70 md:py-10 min-h-[85.9vh]'>
        <h1 className='text-2xl font-bold text-center'>PassOP</h1>
        <p className='text-center font-extralight'>Manage Your Passwords Here</p>
        <div className="flex flex-col text-black p-4 gap-3 items-center">
          <input value={form.site} placeholder='Enter url' className='rounded-full border bg-blue-50  border-gray-600 w-full p-4 py-0.5 ' type="text" name="site" id="site" onChange={handleChange} />
          <div className="flex flex-col md:flex-row gap-5 w-full">
            <input value={form.username} placeholder='Enter Username' className='rounded-full border bg-blue-50 border-gray-600 w-full p-4 py-0.5' type="text" name="username" id="username" onChange={handleChange} />
            <div className="relative">
              <input ref={passwordRef} value={form.password} placeholder='Enter Password' className='rounded-full border bg-blue-50  border-gray-600 w-full p-4 py-0.5 ' type="password" name="password" id="password" onChange={handleChange} />
              <span className='absolute top-[6px] right-2 cursor-pointer' onClick={showPassword}>
                <img ref={eyeref} className='w-[20px] ' src="icons/eye.png" alt="" />
              </span>
            </div>
          </div>
          <button className='flex justify-center items-center bg-blue-900 text-white rounded-full border-1 border-blue-950 w-fit px-3 py-0.5 my-2 hover:bg-blue-800 cursor-pointer' onClick={savePassword}>
            <lord-icon
              src="https://cdn.lordicon.com/jectmwqf.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#ffffff,secondary:#1b1091"
              style={{ "width": "25px", "height": "25px" }}>
            </lord-icon>Save
          </button>
        </div>
        <div className="table w-full">
          <h2>Your Passwords</h2>
          {passwordArray.length === 0 ? <div>Your Passwords Are Empty</div> :
            <table className="table-fixed rounded-md overflow-hidden w-full">
              <thead className='bg-blue-950 text-white text-center'>
                <tr>
                  <th className='py-1'>Site</th>
                  <th className='py-1'>UserName</th>
                  <th className='py-1'>Password</th>
                  <th className='py-1'>Actions</th>
                </tr>
              </thead>
              <tbody className='bg-sky-200'>
                {passwordArray.map((item, index) => {
                  return <tr key={index}>
                    <td className='py-1 border-white text-center'>
                      <div className='flex justify-center item-center'>
                        <a href={item.site} target="_blank">{item.site}</a>
                        <div className='copy cursor-pointer size-7' onClick={() => { copyText(item.site) }}>
                          <lord-icon
                            style={{ "width": "18px", "height": "18px", "padding": "4px 0 0 4px" }}
                            src="https://cdn.lordicon.com/fjvfsqea.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#121331,secondary:#3080e8">
                          </lord-icon>
                        </div>
                      </div>
                    </td>
                    <td className='py-1 border-white text-center'>
                      <div className='flex justify-center item-center'>
                        {item.username}
                        <div className='copy cursor-pointer size-7' onClick={() => { copyText(item.username) }}>
                          <lord-icon
                            style={{ "width": "18px", "height": "18px", "padding": "4px 0 0 4px" }}
                            src="https://cdn.lordicon.com/fjvfsqea.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#121331,secondary:#3080e8">
                          </lord-icon>
                        </div>
                      </div>
                    </td>
                    <td className='py-1 border-white text-center'>
                      <div className='flex justify-center item-center'>
                        {item.password}
                        <div className='copy cursor-pointer size-7' onClick={() => { copyText(item.password) }}>
                          <lord-icon
                            style={{ "width": "18px", "height": "18px", "padding": "4px 0 0 4px" }}
                            src="https://cdn.lordicon.com/fjvfsqea.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#121331,secondary:#3080e8">
                          </lord-icon>
                        </div>
                      </div>
                    </td>
                    <td className='py-1 border-white text-center'>
                      <span className=' edit cursor-pointer px-1' onClick={() => { editPassword(item.id) }}>
                        <lord-icon
                          src="https://cdn.lordicon.com/exymduqj.json"
                          trigger="hover"
                          stroke="bold"
                          colors="primary:#121331,secondary:#3080e8"
                          style={{ "width": "18px", "height": "18px" }}>
                        </lord-icon>
                      </span>
                      <span className=' delete cursor-pointer px-1' onClick={() => { deletePassword(item.id) }}>
                        <lord-icon
                          src="https://cdn.lordicon.com/hwjcdycb.json"
                          trigger="hover"
                          stroke="bold"
                          colors="primary:#121331,secondary:#3080e8"
                          style={{ "width": "18px", "height": "18px" }}>
                        </lord-icon>
                      </span>
                    </td>
                  </tr>
                })}
              </tbody>
            </table>}
        </div>

      </div>
    </>
  )
}

export default Manger
