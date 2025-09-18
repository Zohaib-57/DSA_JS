function selectionSort(array) {
	let n = array.length;

	for (let i = 0; i < n - 1; i++) {
		let minIndex = i;
		for (let j = i + 1; j < n; j++) {
			if (array[j] < array[minIndex]) {
				minIndex = j;
			}
		}
		[array[i], array[minIndex]] = [array[minIndex], array[i]];

		console.log(`Pass ${i + 1}:`, array);
	}
	return array;
}
let array = [64, 25, 12, 22, 11];
let sortedArray = selectionSort(array);
console.log("Sorted array:", sortedArray);
