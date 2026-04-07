import React from 'react'
import { useEffect , useRef } from 'react'
import gsap from 'gsap'


const App = () => {
  const svgRef = useRef(null);
  const FinalPath =`M 10 140 Q 250 140 990 140`;

  useEffect(() => {
    gsap.from('.featured-work', { duration: 1, y: 50, opacity: 0, ease: "power3.out" });
  },[]);

   const userMouseEnter = (dets) => {
      const svgsize = dets.currentTarget.getBoundingClientRect();
      const y = dets.clientY - svgsize.top;
      const x = dets.clientX - svgsize.left;
      const Path=`M 10 140 Q ${x} ${y} 990 140`;
      gsap.to(svgRef.current,{
        attr:{d:Path},
        duration:0.2,
        ease:"power3.out",
      })
   };
     const userMouseLeave =()=>{
    gsap.to(svgRef.current,{
      attr:{d:FinalPath},
      duration:1.8,
      ease:"elastic.out(1,0.2)",
    })
   }

  // let Path = `M 10 140 Q 250 140 990 140`;
  // let upPath =`M 10 140 Q 500 30 990 140`;
  // let downPath=`M 10 140 Q 500 220 990 140`;


  return (
    <div className=' w-full h-screen  '>
    <div className='flex flex-col w-full h-screen items-center justify-center bg-[url("https://images.unsplash.com/photo-1636306950045-4dbb10b7e0f4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")]  bg-cover bg-center'>
        <div className='flex items-center justify-center pt-40'>
        <h1 className='featured-work text-[120px] font-[Anurati] text-[#black] text-shadow-gray-500 text-shadow-sm'>Featured Work</h1>
      </div>
      <div onMouseMove={userMouseEnter} onMouseLeave={userMouseLeave}
      className='string flex items-center justify-center '>
          <svg width="1000" height="300" fill="#f9a8d4" xmlns="http://www.w3.org/2000/svg">
          <path ref={svgRef} d="M 10 140 Q 600 30 990 140" stroke="black" stroke-width="2" fill="transparent" />
          </svg>
      </div>
      <div>
        <div className='w-full flex flex-row pb-10 items-center absolute left-0 px-40 justify-between'>
          <button className='px-10 py-2 border rounded-3xl'>Apply now</button>
          <button className='px-10 py-2 border rounded-3xl'>Learn More</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default App