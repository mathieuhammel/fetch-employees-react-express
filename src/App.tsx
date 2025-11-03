import { useEffect, useState } from "react";
import "./App.css";

function App() {
	const [employee, setEmployee] = useState<any>(null);

	useEffect(() => {
		fetch("http://localhost:3310/api/employees")
			.then((res) => res.json())
			.then((data) => setEmployee(data.results[0]))
			.catch((err) => console.error(err));
	}, []);

	return (
		<div>
			<h1>Employee</h1>
			{employee ? (
				<div>
					<p>
						<strong>Name :</strong> {employee.name.first} {employee.name.last}
					</p>
					<p>
						<strong>Email :</strong> {employee.email}
					</p>
					<img
						src={employee.picture.medium}
						alt={`${employee.name.first} ${employee.name.last}`}
					/>
				</div>
			) : (
				<p>Loading...</p>
			)}
		</div>
	);
}
export default App;
