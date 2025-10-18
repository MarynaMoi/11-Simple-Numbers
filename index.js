console.log("Прості числа:");
inner: for (let numerator = 1; numerator <= 100; numerator++) {
  for (let denominator = 2; denominator < numerator; denominator++) {
    if (numerator % denominator === 0) continue inner;
  }
  console.log(numerator);
}
