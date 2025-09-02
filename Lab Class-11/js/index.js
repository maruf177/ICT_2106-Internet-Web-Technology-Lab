// object creation

// var student1 = {
//   name: "abdullah",
//   age: 20,
//   year: "2nd",
//   courses: ["JavaScript", "Python", "Java"],
// };

// using constructor function
function Student(name, age, year, courses) {
  this.name = name;
  this.age = age;
  this.year = year;
  this.courses = courses;

  this.display = function () {
    document.write(this.name + " has taken the " + courses[0] + " course.<br>");
  };
}

var student2 = new Student("Ali", 22, "3rd", ["C++", "PHP", "Ruby"]);
student2.display();

var car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  features: ["Air Conditioning", "Bluetooth", "Fast"],
};

document.write(
  car.brand +
    "<br>" +
    car.model +
    "<br>" +
    car.year +
    "<br>" +
    car.features.join(", ") +
    "<br>"
);


// dom manipulation
// get elements by id
var a = document.getElementById("header1");
a.innerHTML="hello";
document.write(a.innerHTML + "<br>");

var text= document.getElementById("header");
text.innerHTML = "<span style='color: blue;'>Welcome</span>";

// get elements by tag name
var b= document.getElementsByTagName("h2");
document.writeln(b[0].innerHTML + "<br>");

var text2= document.querySelector(".header3");
document.writeln(text2.innerHTML + "<br>");

var text3= document.querySelectorAll(".header3")[1];
document.writeln(text3.innerHTML + "<br>");

document.querySelector(".my-div a").innerHTML = "Contact Us";

