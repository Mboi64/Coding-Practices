function getWeekday(dateString) {
  let year = dateString.substring(0, 4);
  let month = dateString.substring(5, 7);
  let day = dateString.substring(8);
  const date = new Date(`${year}-${month}-${day}`);
  let result = null;
  switch (date.getDay() + 1) {
    case 1:
      result = "Monday";
      break;
    case 2:
      result = "Tuesday";
      break;
    case 3:
      result = "Wednesday";
      break;
    case 4:
      result = "Thursday";
      break;
    case 5:
      result = "Friday";
      break;
    case 6:
      result = "Saturday";
      break;
    default:
      result = "Sunday";
  }
  return result;
}

console.log(getWeekday("2025-11-06"));

console.log(getWeekday("1999-12-31"));

console.log(getWeekday("1111-11-11"));

console.log(getWeekday("2026-11-08"));
