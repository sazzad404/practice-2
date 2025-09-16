import Counter from "./counter";
import "./App.css";
import Batman from "./batman"

function App() {
	function handleClick() {
		alert("i am clicked");
	}

	const handleClick2 = () => {
		alert("click 2");
	};

	const handleAdd5 = (num) => {
		const newNum = num + 5;
		alert(newNum);
	};

	return (
		<>
			<h3>Vite + React</h3>
			<Batman></Batman>
			<Counter></Counter>

			<button
				onClick={function handleClick1() {
					alert("alert1");
				}}
			>
				Click me1
			</button>
			<button onClick={handleClick}>Click me</button>
			<button onClick={handleClick2}>click me 2</button>
			<button onClick={() => handleAdd5(10)}>add 5</button>
		</>
	);
}

export default App;
