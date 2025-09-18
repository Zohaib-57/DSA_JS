// Array Insertion
function arrayInsertion() {
    let arr = [1, 2, 3, 4, 5];
    let size = arr.length;
    
    console.log("Current elements of array:");
    for(let i = 0; i < size; i++) {
        console.log(`Index: ${i} Value: ${arr[i]}`);
    }
    
    const newEle = parseInt(prompt("Enter the new element: "));
    const pos = parseInt(prompt(`Enter the position (0 to ${size}) to insert: `));
    
    if(pos < 0 || pos > size) {
        console.log("Invalid position!");
        return;
    }
    
    // Insert new element using splice
    arr.splice(pos, 0, newEle);
    size = arr.length;
    
    console.log("\nArray after insertion:");
    for(let i = 0; i < size; i++) {
        console.log(`Index: ${i} Value: ${arr[i]}`);
    }
}

arrayInsertion();