let myobj = {'name': 'james', 'age': 35, 'job': 'teacher', 'salary': 20000};

for (const key in myobj) {
    console.log(key, 'has value', myobj[key]);
}