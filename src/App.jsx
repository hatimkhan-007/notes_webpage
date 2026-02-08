import React, { useState } from 'react';

const App = () => {

  const [heading, setHeading] = useState("");
  const [data, setData] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copytask = [...task];
    copytask.push({ heading, data });
    setTask(copytask);

    console.log(task);

    setHeading("");
    setData("");
  };

  const deletenote=(idx)=>{
    const copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-black">

      {/* Left Side */}
      <div className="lg:w-1/2 w-full p-8 border-b lg:border-b-0 lg:border-r border-amber-200">

        <h1 className="text-3xl font-bold text-amber-400 mb-6">
          Notes
        </h1>

        <form
          onSubmit={submitHandler}
          className="w-full max-w-md bg-zinc-900 shadow-2xl rounded-2xl p-8 space-y-6"
        >

          <input
            type="text"
            placeholder="Enter The Heading"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            className="w-full h-12 px-4 text-white text-lg bg-transparent border-2 border-amber-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />

          <textarea
            placeholder="Enter The Data"
            value={data}
            onChange={(e) => setData(e.target.value)}
            rows="5"
            className="w-full px-4 py-3 text-white text-lg bg-transparent border-2 border-amber-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-amber-700 text-white text-xl py-3 rounded-xl hover:bg-amber-800 hover:scale-95 active:scale-90 transition-all duration-200"
          >
            Submit
          </button>

        </form>
      </div>


      {/* Right Side */}
      <div className="lg:w-1/2 w-full p-8 overflow-auto">

        <h1 className="text-3xl font-bold text-amber-400 mb-6">
          Recent Notes
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {task.map(function (elem, idx) {
            return (
              <div key={idx} className="bg-zinc-900 h-50 overflow-hidden flex justify-between  flex-col relative items-start pt-7 pb-5 text-white p-5 rounded-2xl border border-amber-400 shadow-lg hover:shadow-amber-500/30 transition-all">
                <div>
                  <h3 className='text-xl font-bold text-blue-400 leading-tight pb-2'>{elem.heading}</h3>
                  <p className='text-l text-gray-400 leading-tight'>{elem.data}</p>
                  </div>
                  <button onClick={(idx)=>{
                    deletenote(idx)
                  }} className='w-full bg-amber-950 p-1 hover:bg-cyan-900 hover:scale-95 rounded'>Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
