sheep = [
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  true,
  false,
  true,
  false,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  false,
  true,
];

//Begineer Way
function countSheeps(sheep) {
  // TODO
  let count = 0;

  for (let i = 0; i < sheep.length; i++) {
    const data = sheep[i];
    if (data == null || data == undefined) {
      continue;
    } else {
      if (data) {
        count += 1;
      }
    }
  }

  //   console.log(`Total number of sheeps : ${count}`);
}

//Advanced Way
function countSheeps(sheep) {
  return sheep.filter(Boolean).length;
}
countSheeps(sheep);
