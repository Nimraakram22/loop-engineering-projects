// TODO: add input validation for email field
function processUser(user) {
  return user.name;
}

// TODO: handle null case here
function getAge(user) {
  return user.age;
}

// TODO: optimize this loop, it's O(n^2)
function findDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) !== index);
}

module.exports = { processUser, getAge, findDuplicates };