// import React, { useEffect, useState } from 'react';
// import Quill  from "quill"
// import { useRef } from 'react';
// import { JobCategories } from '../assets/assets';
// const AddJob = () => {

//   const [title, setTitle] = useState("");
//   const [location, setLocation] = useState("");
//   const [category, setCategory] = useState("");
//   const [level, setLevel] = useState("");
//   const [salary, setSalary] = useState("");

//   const editorRef = useRef(null)
//   const quillRef = useRef(null)

// useEffect(()=>{

//   if (!quillRef.current && editorRef.current){
//     quillRef.current = new Quill(editorRef.current,{
//       theme:"snow",
//       placeholder:"Write Job Description Here",
//   } )
//   } 
// })

//   return (
//     <div>
//       <div>
//         <p>Job Title</p>

//         <input
//           type="text"
//           placeholder="Type Here"
//           onChange={(e) => setTitle(e.target.value)}
//           value={title}
//           required
//         />

//       </div>
//       <div>
//         <p>Job Description</p>
//         <div ref={editorRef}>

//         </div>
//       </div>
//       <div>
//         <div>
//           <p>Job Category</p>
//           <select onChange={(e) => setCategory(e.target.value)} >
//             {JobCategories.map((category, index) =>(
//               <option key={index} value={category}>{category}</option>
//             ))}
            
//           </select>
//         </div>

//         <div>
//           <p>Job Location</p>
//           <select onChange={(e) => setLocation(e.target.value)} >
//             {JobCategories.map((location, index) =>(
//               <option key={index} value={location}>{location}</option>
//             ))}
            
//           </select>
//         </div>

//         <div>
//           <p>Job Level</p>
//           <select onChange={(e) => setLevel(e.target.value)} >
//             <option value="Beginner level">Beginner level</option>
//             <option value="Intermediate level">Intermediate level</option>
//             <option value="Advanced level">Advanced level</option>
          
//           </select>
//         </div>
//            <p>Job Salary</p>
//            <input type="Number"  placeholder='2500' onChange={(e) => setSalary(e.target.value)}/>
//       </div>
//     </div>
//   );
// }

// export default AddJob;
import React, { useEffect, useState, useRef } from 'react';
import Quill from "quill";
import { JobCategories } from '../assets/assets';

const AddJob = () => {

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [salary, setSalary] = useState("");

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {

    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write Job Description Here",
      })
    }

  })

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">

      {/* Job Title */}
      <div className="mb-5">
        <p className="font-semibold mb-2">Job Title</p>

        <input
          type="text"
          placeholder="Type Here"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
          className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

      </div>

      {/* Job Description */}
      <div className="mb-6">
        <p className="font-semibold mb-2">Job Description</p>

        <div
          ref={editorRef}
          className="bg-white border rounded-md min-h-[150px]"
        >

        </div>

      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Category */}
        <div>
          <p className="font-semibold mb-2">Job Category</p>

          <select
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          >

            {JobCategories.map((category, index) => (
              <option key={index} value={category}>{category}</option>
            ))}

          </select>

        </div>

        {/* Location */}
        <div>
          <p className="font-semibold mb-2">Job Location</p>

          <select
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          >

            {JobCategories.map((location, index) => (
              <option key={index} value={location}>{location}</option>
            ))}

          </select>

        </div>

        {/* Level */}
        <div>
          <p className="font-semibold mb-2">Job Level</p>

          <select
            onChange={(e) => setLevel(e.target.value)}
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          >

            <option value="Beginner level">Beginner level</option>
            <option value="Intermediate level">Intermediate level</option>
            <option value="Advanced level">Advanced level</option>

          </select>

        </div>

        {/* Salary */}
        <div>
          <p className="font-semibold mb-2">Job Salary</p>

          <input
            type="Number"
            placeholder="2500"
            onChange={(e) => setSalary(e.target.value)}
            className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>
        <button className='w-28 py-3 mt-4 bg-black text-white rounded'>Add</button>

      </div>

    </div>
  );
}

export default AddJob;