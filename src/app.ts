

const cookRice = (rice: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Cooked ${rice}`);
    }, 1000);
  });
};

const cook = async () => {
  const rice = await cookRice("Rice");
  console.log(rice);

  const beef = await cookRice("Beef");
  console.log(beef);

  const vegetables = await cookRice("Vegetables");
  console.log(vegetables);

  
}  

cook();
