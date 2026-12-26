console.log("Requesting Data...\n");

const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) resolve("Data fetched successfully!");
  else reject("Something went wrong with the request");
});

myPromise
  .then((res) => console.log(res))
  .catch((res) => console.log(res))
  .finally(() => console.log("\nRequest Completed!"));

// Requesting Data...

// Data fetched successfully! || Something went wrong with the request

// Request Completed!
