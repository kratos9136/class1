import React, {useState} from 'react'
import Card from './components/Card'

const App = () => {
  const [userName,setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [userImage, setUserImage] = useState('')
  const [userDescription, setUserDescription] = useState('')

  const [allUsers, setAllUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    
    const oldUsers = [...allUsers]
    oldUsers.push({userName,userRole,userImage,userDescription})
    console.log(oldUsers);
    

    setAllUsers(oldUsers)

    setUserName('')
    setUserImage('')
    setUserDescription('')
    setUserRole('')

  }
  
  const deleteHandler = (idx) => {
    const copyUsers = [...allUsers]
    copyUsers.splice(idx,1)
    
    setAllUsers(copyUsers)
  }


  return (
    <div className='h-screen bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex flex-wrap p-2'>
        <input
          value={userName}
          onChange={(e)=>{
            setUserName(e.target.value)
          }}
          className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 lg:w-[45%] '
          type="text" placeholder='Enter your Name' />
        <input
          value={userImage}
          onChange={(e)=>{
            setUserImage(e.target.value)
          }}
          className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 lg:w-[45%] '
          type="text" placeholder='Image URL' />
        <input
          value={userRole}
          onChange={(e)=>{
            setUserRole(e.target.value)
          }}
          className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 lg:w-[45%] '
          type="text" placeholder='Role' />
        <input
          value={userDescription}
          onChange={(e)=>{
            setUserDescription(e.target.value)
          }}
          className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 lg:w-[45%] '
          type="text" placeholder='Description' />

        <button className='px-5 py-2 bg-emerald-700 active:scale-95 cursor-pointer  rounded m-2 w-[90%]'>Create user</button>
      </form>

      {allUsers.map((elem,idx)=>(
        
        <div key={idx} className='px-2  py-10  flex flex-wrap'>
        <div key={idx} className='lg:w-[23vw] md:w-[30vw] sm:w-[45vw]  rounded-xl p-5 flex flex-col items-center text-center  bg-white text-black'>
        <img className='h-24 w-24 rounded-full object-cover object-center' src={elem.userImage} alt="" />
        <h1 className='text-2xl font-bold'>{elem.userName}</h1>
        <h5 className='text-base text-blue-500 font-semibold my-4'>{elem.userRole}</h5>
        <p className='text-sm font-medium leading-tight '>{elem.userDescription}</p>
        <button onClick={()=>{
          deleteHandler(idx)
        }} className='px-4 py-2 rounded cursor-pointer active:scale-95 bg-red-600 text-white font-semibold mt-4'>Remove</button>
        
        </div>
        </div>
        
    ))}
      
       

      </div>
    
  )
}

export default App