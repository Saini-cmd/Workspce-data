function simpleInterest(p, r, t) {
    console.log(`Principal Amount : ${p} Rs.\nRate of Interest : ${r}% per annum\nTime Period : ${t} years`);
    let s1 = (p * r * t) / 100;
    console.log(`Simple Interest is : ${s1} Rs.`);
}

let values = [35000, 3.5, 2];
simpleInterest(...values);