let str = "eloquent";
let value = "";

//Begineer Way
function removeChar(str) {
  //You got this!

  if (str.length < 2) {
    str = "";
  } else {
    value = str.substr(1, str.length - 2);
  }
  return value;
}

//Advanced way
function removeChar(str) {
  return str.slice(1, -1);
}

removeChar(str);
