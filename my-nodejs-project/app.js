const person = {
  name: "John",
  age: 30,
  address: {
    street: "123 Main St",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  },
  food: {
    breakfast: {
      eggs: 2,
      toast: 1,
    },
  },
  eat: function () {
    return "eating";
  },
};

const person1 = { ...person, address: { ...person.address }, food: { breakfast: {...person.food.breakfast}} };  //shallow copy
const person2 = Object.assign({}, person);
person1.address.street = "454 Main St";
person1.food.breakfast = "beggar"
console.log(person);
console.log(person1);
