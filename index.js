const filterByAge = (array) => { if (array.age <= 50) return array};

const filterByScore = (array) => {if (array.score > 75) return array};

const filterByServiceRecord = (array) => {array.serviceRecord > 5};

const sortByScore = () => {};

const getMeanAge = () => {};

const getMeanAgeReduce = () => {};

const getNamesOnly = () => {};

module.exports = {
  filterByAge,
  filterByScore,
  filterByServiceRecord,
  sortByScore,
  getMeanAge,
  getMeanAgeReduce,
  getNamesOnly,
};
