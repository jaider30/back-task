import axios from "axios";

const URL = 'http://localhost:8000/tasks';

export const fetchTask = async (id: string) => {
    const res = await axios.get(`${URL}/${id}`);
    return res.data;
}
export const createTask = async (title: string, description: string, responsible: string, priority: string) => {
    const res = await axios.post(`${URL}/create`, {
        title,
        description,
        responsible,
        priority
      });
    return res.data;
}

export const updateTask = async (
    id: string,
    updates: Partial<{
        title: string;
        description: string;
        responsible: string;
        priority: string;
        status: boolean;
    }>
) => {
    const res = await axios.put(`${URL}/update/${id}`, updates);
    return res.data;
}

export const deleteTask = async (id: string) => {
    const res = await axios.delete(`${URL}/delete/${id}`);
    return res.data;
}

export const fetchTasks = async () => {
    const res = await axios.get(URL);
    return res.data;
}
