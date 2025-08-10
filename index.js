const filterByAge = (array) => array.age <= 50;

const filterByScore = (array) => array.score >= 75;

const filterByServiceRecord = (array) => array.serviceRecord >= 5;

const sortByScore = (array) => array.sort((a, b) => b.score - a.score);

const getMeanAge = (array) => {
  const meanAge = array.reduce((a, b) => a + b.age, 0);
  return meanAge / array.length;
};

const getMeanAgeReduce = (array) => {
  const { sum, count } = array.reduce(
    (a, b) => ({ sum: a.sum + b.age, count: a.count + 1 }),
    { sum: 0, count: 0 });
  return sum / count;
};

const getNamesOnly = (array) => array.name;

module.exports = {
  filterByAge,
  filterByScore,
  filterByServiceRecord,
  sortByScore,
  getMeanAge,
  getMeanAgeReduce,
  getNamesOnly,
};
