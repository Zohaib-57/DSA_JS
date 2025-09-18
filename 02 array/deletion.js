// Array Deletion
function arrayDeletion() {
	let arr = [7, 8, 9, 10, 11, 12];
	let size = arr.length;

	console.log("Current elements of array:");
	for (let i = 0; i < size; i++) {
		console.log(`Index: ${i} Value: ${arr[i]}`);
	}

	const pos = parseInt(
		prompt(`Enter the position (0 to ${size - 1}) to delete: `)
	);

	if (pos < 0 || pos >= size) {
		console.log("Invalid position!");
		return;
	}

	// Delete element using splice
	arr.splice(pos, 1);
	size = arr.length;

	console.log("\nArray after deletion:");
	for (let i = 0; i < size; i++) {
		console.log(`Index: ${i} Value: ${arr[i]}`);
	}
}

arrayDeletion();
