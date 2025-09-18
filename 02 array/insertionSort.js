function insertionSort() {
	let n = array.length;
	for (let i = 0; i < n; i++) {
		let key = array[i];
		let j = i - 1;

		while (j >= 0 && array[i] > key) {
			array[j + 1] = array[j];
			j = j - 1;
		}
		array[j + 1] = key;

		console.log(`Pass ${i}:`, array);
	}
	return array;
}

let array = [12, 11, 13, 5, 6];
console.log("Original Array:", array);
let sortedArray = insertionSort(array);
console.log("Sorted Array:", sortedArray);
