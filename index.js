const filterByAge = (array) => array.age <= 50;

const filterByScore = (array) => array.score >= 75;

const filterByServiceRecord = (array) => array.serviceRecord >= 5;

const sortByScore = (array) => array.slice().sort((a, b) => b.score - a.score);

const getMeanAge = (array) => {
  const meanAge = array.reduce((acc, candidats) => acc + candidats.age, 0);
  return meanAge / array.length;
};

const getMeanAgeReduce = (array) => {
  const { sum, count } = array.reduce(
    (acc, persons) => ({ sum: acc.sum + persons.age, count: acc.count + 1 }),
    { sum: 0, count: 0 }
  );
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
