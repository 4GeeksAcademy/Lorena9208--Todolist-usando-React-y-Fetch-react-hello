import React, { useEffect, useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const userName = 'Lorena9208'
	const url = 'https://playground.4geeks.com/todo'

	const [todos, setTodos] = useState([]);
	const [newTask, setNewTask] = useState('');
	const [showClose, setShowClose] = useState(false);
	const [savedTodoList, setSavedTodoList] = useState([])



	const fetchTodos = async () => {
		try {
			const resp = await fetch(url + '/users/' + userName)
			if (!resp.ok) throw new Error(resp.status)
			const data = await resp.json()
			setTodos(data.todos)
		}
		catch (error) {
			createUser()
		}
	}



	const createUser = async () => {

		try {
			const resp = await fetch(url + '/users/' + userName, {
				headers: {
					'Content-Type': 'application/json'
				},
				method: 'POST'
			})
			if (!resp.ok) throw new Error('error creating user' + resp.status)
			return fetchTodos()
		}
		catch (error) {

		}
	}

	const createTodo = async () => {
		if (newTask.trim().length === 0) {
			return
		}

		const newTodo = {
			label: newTask, is_done: false
		}

		try {
			const resp = await fetch(url + '/todos/' + userName, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(newTodo)
			})
			if (!resp.ok) throw new Error('Error creating new task')
			const data = await resp.json()
			console.log(data)
			setTodos([...todos, data])
		} catch (error) {
			
		}
	}

	useEffect(() => {
		fetchTodos();
	}, [])

	const handleSubmit = e => {
		e.preventDefault();
		createTodo();
		setNewTask('');
	}

	const handleChange = e => {
		setNewTask(e.target.value)
	}

	const handleDelete = async (id) => {
		

		try {
			const resp = await fetch(url + '/todos/' + id, {
				method: 'DELETE'
			})
			if (!resp.ok) throw new Error('error deleting todo')
			let aux = [...todos]
			aux = aux.filter(el => el.id != id)
			setTodos(aux)
		}
		catch (error) {

		}
	}




	return (
		<div className="text-center">


			<h1
				className="display-1 fw-lighter font-family-sans-serif"
				style={{ color: '#f8c1ded2' }}>todos</h1>


			<form className="border mb-3 w-25 mx-auto shadow"
				onSubmit={handleSubmit}
			>
				<div className="input-group">

					<input
						type="text"
						className="form-control border-0 ps-4"
						placeholder="What needs to be done?"
						aria-label="new to-do"
						value={newTask}
						onChange={handleChange} />
				</div>

				<ul
					className="text-start fw-lighter p-0">

					{todos?.map(el =>

						<div
							className="border-bottom my-3 px-4 py-2"
							key={el.id}
							onMouseEnter={() => setShowClose(el.id)}
							onMouseLeave={() => setShowClose(null)}>

							{el.label}

							<span
								className="fa-solid fa-x delete-icon float-end"
								style={{ color: '#fc0015b8', display: showClose === el.id ? 'inline-block' : 'none' }}
								onClick={() => handleDelete(el.id)}>
							</span>
						</div>
					)}
				</ul>

				<p className="mt-3 px-4 text-start fw-lighter p-0">
					{todos.length} {todos.length === 1 ? 'item left' : 'items left'}
				</p>

			</form>


		</div >
	);
};

export default Home;