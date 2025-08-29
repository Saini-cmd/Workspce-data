console.log('FRUITS\n1. Apple\n2. Banana\n3. Mango\n4. Watermelon');

let choice = 3;
console.log('Your choice :', choice);

switch(choice) {
    case 1:
        console.log('You chose apple');
        break;

    case 2:
        console.log('You chose banana');
        break;

    case 3:
        console.log('You chose mango');
        break;

    case 4:
        console.log('You chose watermelon');
        break;

    default:
        console.log('Invalid choice made');
        break;
}