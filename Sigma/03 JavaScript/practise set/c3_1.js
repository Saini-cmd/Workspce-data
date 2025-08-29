let obj = {'harry': 98, 'rohan': 70, 'subham': 45};

for (let i = 0; i < Object.entries(obj).length; i++) {
    let [name, marks] = Object.entries(obj)[i];
    console.log(name, 'has', marks, 'marks');
}
