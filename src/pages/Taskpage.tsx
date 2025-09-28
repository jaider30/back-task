import React, { useState, useEffect } from 'react'
import { fetchTask, createTask, updateTask, deleteTask} from '../api/taskapi'
import { useParams, useNavigate } from 'react-router-dom'


export default function Taskpage() {
   const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [responsible, setResponsible] = useState("")
    const [priority, setPriority] = useState("")
    const params = useParams();
    const navigate = useNavigate();

    const handlesubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
          if (!params.id) {
            await createTask(title, description, responsible, priority);
            navigate("/");
        } else {
           await updateTask(params.id, { title, description, responsible, priority });
            (e.target as HTMLFormElement).reset();
            navigate("/");
        }
        } catch (error) {
          console.error(error);
        }
      };

   useEffect(() => {
    const loadTask = async () => {
        if (params.id) {
            fetchTask(params.id).then((data) => {
                const { title, description, responsible, priority } = data;
                setTitle(title);
                setDescription(description);
                setResponsible(responsible);
                setPriority(priority);
            });
        }
    };
    loadTask();
   }, [params.id]);

  return (
    <div className="flex items-center justify-center h-[calc(100vh-10rem)]">

      <div>
        <form className="bg-zinc-950 p-10" onSubmit={handlesubmit}>
        <h1 className="text-2xl mb-3 my-4 font-bold">{params.id ? "Update Task" : "Create Task"}</h1>

        <input className="block py-2 px-3 mb-4 w-full text-white " 
        autoFocus
        type="text" value={title} placeholder="Task Name" onChange={e => setTitle(e.target.value)} />
        <textarea className="block py-2 px-3 mb-4 w-full text-white" 
        name="description" placeholder="description" rows={3} id="" value={description} onChange={e => setDescription(e.target.value)}>
        </textarea>
         <input className="block py-2 px-3 mb-4 w-full text-white" 
        type="text" value={responsible} placeholder="Responsible" onChange={e => setResponsible(e.target.value)} />
         <input className="block py-2 px-3 mb-4 w-full text-white" 
        type="text" value={priority} placeholder="Priority" onChange={e => setPriority(e.target.value)} />
        {/* <button>save</button>
         */}
        <button className='bg-white hover:bg-slate-300 text-slate-400 py-2 px-4 rounded'>{params.id ? "Update" : "Create"}</button>
      </form>
          {
            params.id && (
              
        <button
        className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full mt-3'
          onClick={async() => {
          try {
            await deleteTask(params.id as string);
            navigate("/");
          } catch (error) {
            
          }
        }}
      >
        Delete
      </button>
            )
          }
    </div>

    </div>
  )
}
