async function getData() {
  try {
    const fetchPromise = await fetch("http://localhost:8080/classroom"); // fetch returns a Promise, 'await' fulfullis the response
    console.log(fetchPromise); // Response {..}

    const res = await fetchPromise.json(); // .json() method also returns a Promise, later fulfilled by 'await'
    console.log(res); // [{..}, {..}]
  } catch (error) {
    console.log(error);
  } finally {
    console.log("\nData Fetched successfully!");
  }
}

getData();

/*
await pauses the execution of the surrounding async function until the Promise settles.
    - If fulfilled, await gives you the fulfilled value.
    - If rejected, await throws the rejection reason.
*/

/*
.then() and await both allow you to access the fulfilled value of a Promise. They just do it using different syntax.
*/
