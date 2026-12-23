const cookAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("No food provided"));
      }
      resolve(`Cooked ${food}`);
    }, 2000);
  });
};

cookAsync("Pizza")
  .then((result) => {
    console.log(result);
    return cookAsync("Pasta");
  })
  .then((result) => {
    console.log(result);
   
  })
  
  .catch((error) => {
    console.error(error.message);
  });
