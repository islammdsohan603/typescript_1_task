const cookRice = (rice: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (rice === "Beef") {
        reject(new Error("Cannot cook beef"));
        return;
      } else {
        resolve(`Cooked ${rice}`);
      }
    }, 1000);
  });
};

const cook = async () => {
  const [rice, vegetables] = await Promise.all([
    cookRice("Rice"),
    cookRice("Vegetables"),
  ]);
  console.log(rice, vegetables);
};

cook();
