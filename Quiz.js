function getMonthName(monthNumber) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (
    Number.isInteger(monthNumber) &&
    monthNumber >= 1 &&
    monthNumber <= months.length
  ) {
    return months[monthNumber - 1];
  } else {
    return "Invalid month";
  }
}

module.exports = getMonthName;