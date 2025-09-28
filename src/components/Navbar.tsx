import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <header className="flex justify-between items-center py-10 px-10">
        <Link to="/">
            <h1 className="text-2xl font-bold">Task Manager</h1>
        </Link>
        <Link to="/task/new" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Create Task
        </Link>
    </header>
  )
}
