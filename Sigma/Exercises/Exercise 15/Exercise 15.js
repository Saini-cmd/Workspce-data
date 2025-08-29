const fs = require('fs');
const path = require('path');

let target = 'myFolder/';
let flist = [];
let files = fs.readdirSync(target);

for (const file of files) {
    let fname = path.extname(file).slice(1);
    if (!flist.includes(fname)) {
        fs.mkdirSync(target + fname);
        flist.push(fname);
        fs.renameSync(target + file, target + `${fname}/` + file);
    }
    else {
        fs.renameSync(target + file, target + `${fname}/` + file);
    }
}

console.log('Clutter Cleared !!');
