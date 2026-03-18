import React from 'react';
import type { Task } from '@/types/task';

export default async function ProjectList() {

  // throw new Error('Error al cargar los proyectos');

  const res = await fetch('https://api.github.com/users/piotr-jura-udemy/repos', { cache: 'no-store' });

  const tasks: Array<Task> = await res.json();//Array<Task> significa que estamos esperando un array de objetos Task'


  return (
    <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
      {tasks.map(task => (
        <li className="mb-4 p-2.5 border-1" key={task.id}>
          <h2 className="text-lg font-bold">{task.name}</h2>
          <p className="text-gray-600">{task.description}</p>
          <p className="text-gray-600">{task.stargazer_count}</p>
        </li>
      ))}
    </ul>
  );
}
