const cook = (food: string, done: (meal: string) => void) => {
  setTimeout(() => {
    done(`Here is your ${food}`);
  }, 2000);
};

cook("pizza", (meal) => {
  console.log(meal);
  cook("chicken", (chickenMeal) => {
    console.log(chickenMeal);
    cook("fish", (fishMeal) => {
      console.log(fishMeal);
      console.log("All meals are ready!");
    });
  });
});
