import { useState } from 'react'
import { Mail } from 'lucide-react';
import { FaGithub } from "react-icons/fa";
import image from './assets/heroimg.jpeg'
import './App.css'

function App() {
  const [isFollow, setisFollow] = useState(false);
  const [isfollowcount, setisfollowcount] = useState(100)
  const profile = [
    {
      id:1,
      name:"Ganesh Prajapati",
      work:"Software Engineer,Indore",
      skill:["React", "JavaScript", "Html"],
      project:128,
      follower:100,
      following:49,
      img:image,

    },
    //  {
    //   id:2,
    //   name:"Ganesh Prajapati",
    //   work:"Software Engineer,Indore",
    //   skill:["React", "JavaScript", "Html"],
    //   project:128,
    //   follower:100,
    //   following:49,
    //   img:"https://i.pravatar.cc/150?img=12",

    // },
    //  {
    //   id:3,
    //   name:"Ganesh Prajapati",
    //   work:"Software Engineer,Indore",
    //   skill:["React", "JavaScript", "Html"],
    //   project:128,
    //   follower:100,
    //   following:49,
    //   img:"https://i.pravatar.cc/150?img=12",

    // },
    //  {
    //   id:4,
    //   name:"Ganesh Prajapati",
    //   work:"Software Engineer,Indore",
    //   skill:["React", "JavaScript", "Html"],
    //   project:128,
    //   follower:100,
    //   following:49,
    //   img:"https://i.pravatar.cc/150?img=12",

    // },
    //  {
    //   id:5,
    //   name:"Ganesh Prajapati",
    //   work:"Software Engineer,Indore",
    //   skill:["React", "JavaScript", "Html"],
    //   project:128,
    //   follower:100,
    //   following:49,
    //   img:"https://i.pravatar.cc/150?img=12",

    // },
    // {
    //   id:6,
    //   name:"Ganesh Prajapati",
    //   work:"Software Engineer,Indore",
    //   skill:["React", "JavaScript", "Html"],
    //   project:128,
    //   follower:100,
    //   following:49,
    //   img:"https://i.pravatar.cc/150?img=12",

    // }
  ]

  return (
    <>
    <div className="min-h-screen flex justify-center items-center">
    {/* <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-0 gap-y-15 place-items-center content-center justify-center mt-15 "> */}
      
      {profile.map((item) => (
      <div key={item.id} className="bg-[#2a2860] flex flex-col gap-1 text-white p-4 h-130 rounded-2xl w-100 items-center justify-center transition-transform duration-300 hover:-rotate-2 hover:scale-105 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:transform-none">
        <div className="mb-10 flex  flex-col gap-3">
          <img src={item.img} alt=""
           className="w-45` h-45 rounded-full object-cover border-4 mb-5 mx-auto border-white/20"/>
 <h1 className='text-2xl text-center font-bold'>{item.name}</h1>
        <p className='text-center'>{item.work}</p>
        <div className="flex gap-3 justify-center">
          {item.skill.map((skill,index) => 
            <div key={index} className="border border-white/30 px-3 py-2 rounded-4xl text-center bg-white/10 backdrop-blur-lg">
              {skill}
            </div>
            
          )}
        </div>
        <div className="flex justify-between gap-3 text-center ">
          <div className="py-4 px-5 rounded-xl bg-white/20 backdrop-blur-lg">
            <h1 className=''>Followers <br /> {isfollowcount}</h1>
          </div>
             <div className="py-4 px-5 rounded-xl bg-white/20 backdrop-blur-lg">
            <h1 className=''>following <br /> {item.following}</h1>
          </div>
           <div className="py-4 px-5 rounded-xl bg-white/20 backdrop-blur-lg">
           <h1 className=''>Projects <br /> {item.project}</h1>
          </div>
          </div>
        <div className="flex gap-6 justify-center">
        <button
  onClick={() => { setisFollow(!isFollow);
                 setisfollowcount(isFollow ? isfollowcount - 1 : isfollowcount +1);
      
  }}
  className={`mt-5 px-9 rounded-lg py-1  border text-xl border-white transition cursor-pointer ${
    isFollow ? "backdrop-blur-lg bg-white/10 text-white" : "bg-blue-500 border-none text-white"
  }`}
>
  {isFollow ? "Following" : "Follow"}
</button>
       <a
  href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=ganeshprajapat67849@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-5 border border-white rounded-lg py-2.5 px-3"
>
  <Mail size={29} />
</a>
<a className=" mt-5 border px-3 py-2.5 rounded-lg" href="https://github.com/Ganeshh06"><FaGithub size={30} /></a>
        </div>
        </div>
      </div>
      ))}
</div>
    </>
  )
}

export default App
