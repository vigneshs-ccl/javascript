class Car {
  constructor(data) {
    this.data = data;
    console.log(data);
    
  }
}

class Model extends Car {
  constructor(data){
    super(data)
  }
  view() {
    console.log(`${this.data}`);
  }
}

let parentObj = new Car("parent");

// let childObj = new Model("model");

childObj.view();
