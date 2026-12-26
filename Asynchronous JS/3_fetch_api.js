const newPr = new Promise((resolve, reject) => {
  const fetchedData = fetch("http://localhost:8080/classroom");
  console.log(fetchedData); //Promise { <pending> }

  if (fetchedData !== null) resolve(fetchedData);
  else reject(new Error("Can't fetch"));
});

newPr
  .then((fetchPromiseResolved) => {
    console.log(fetchPromiseResolved); //Response {...}

    return fetchPromiseResolved.json();
  })
  .then((formattedRes) => {
    console.log(formattedRes); // [ {..}, {..}, ..]
  })
  .catch((error) => {
    console.log(error);
  });

// The promises returned by the JS APIs are either resolved by .then() or .await
// They just use different syntax to do so
// 'await()' is much cleaner compared to 'then()'
