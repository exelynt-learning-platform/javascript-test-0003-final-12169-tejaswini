const a = 6;

for(let i=1; i<=a; i++) {
  let b = "";
  for (let j = 1; j <= i; j++) {
   if ((i + j) % 2 === 0) {
      b += "1";
    } else {
      b += "0";
    }
  }
  
 console.log(b);
}