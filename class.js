class Car {
  constructor(name, year) {
    this.name = name;
    this.year = year;
    console.log("constructor created");
  }

  add(a, b) {
    return a + b;
  }
}

// const obj = new Car();

// console.log(obj.add(10,10));

// inheritance

class Parent {
  constructor(car, bike, land) {
    this.car = car;
    this.bike = bike;
    this.land = land;
  }

  property() {
    return `I have ${this.car},${this.bike} and ${this.land}`;
  }
}

const objParent = new Parent("BMW", "RX", "5land");

class Child extends Parent {
  constructor(car, mobile) {
    super(car);
    this.mobile = mobile;
    console.log(car);
    
  }
  show() {
    return `I have my Parent ${this.car} and my moble ${this.mobile}`;
  }
}



const childObj = new Child();

// console.log(childObj.show());




