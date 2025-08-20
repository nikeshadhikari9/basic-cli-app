import readLine from 'readline';
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})
const notes = [];
console.log("Welcome to Note app:")
const showMenu = () => {
    console.log("\n1: Add a Note");
    console.log("2: View Notes");
    console.log("3: Exit");
    rl.question("Choose an option: ", handleInput);
}
const handleInput = (option) => {
    switch (option) {
        case "1":
            rl.question("Write note in this format:\n\"Title\": \"Your Note\"\n", (task) => {
                notes.push(task);
                console.log("Note added successfully.")
                showMenu();
            })
            break;
        case "2":
            if (notes.length > 0) {
                console.log("\nThese are all your notes:");
                let count = 1;
                notes.forEach(note => {
                    console.log(count + "- " + note);
                    count++;
                });
            } else {
                console.log("You don't have any notes.");
            }
            showMenu();
            break;
        case "3":
            console.log("See you again!");
            rl.close();
            break;
        default:
            console.log("Invalid option. Please choose correct option!");
            showMenu();
            break;
    }
}

showMenu();