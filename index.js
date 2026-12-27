let fpasswordEl = document.getElementById("fpassword")
let spasswordEl = document.getElementById("spassword")
let characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
  "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];
function generate() {
  fpasswordEl.textContent=""
  spasswordEl.textContent=""
  for (let i = 0 ; i < 30 ; i++) {
  let pass1= Math.floor(Math.random() * characters.length )
  let pass2= Math.floor(Math.random() * characters.length )
  fpasswordEl.textContent += characters[pass1] 
  spasswordEl.textContent += characters[pass2]
  }
  }  
