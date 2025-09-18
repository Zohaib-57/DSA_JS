function oneDArray() {
	const n = parseInt(prompt("Enter the size of array"));

	// Create array with the given size
	let marks = new Array(n);

	console.log("Enter the marks of the students");

	// Input marks
	for (let i = 0; i <= n - 1; i++) {
		marks[i] = parseInt(prompt(`Enter mark ${i + 1}: `));
	}

	// Display the marks
	console.log("The marks you entered are: ");
	for (let i = 0; i <= n - 1; i++) {
		process.stdout.write(marks[i] + " ");
	}
	console.log(); // New line

	return 0;
}

oneDArray();
