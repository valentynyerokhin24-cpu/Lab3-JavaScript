(function() {
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  // 1. Логіка привітань (Основне завдання)
  console.log("--- Завдання 1: Привітання ---");
  for (var i = 0; i < names.length; i++) {
    var firstLetter = names[i].charAt(0).toLowerCase();
    if (firstLetter === 'j') {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }

  // 2. Логіка прямокутника (Завдання зі скриншота)
  console.log("\n--- Завдання 2: Розрахунок прямокутника ---");
  
  function calculateRectangle(a, b) {
    var perimeter = 2 * (a + b);
    var area = a * b;
    console.log("Анотація: Використано функцію з двома аргументами для обчислення параметрів прямокутника.");
    console.log("Сторони: " + a + " та " + b);
    console.log("Периметр: " + perimeter);
    console.log("Площа: " + area);
  }

  // Приклад виклику
  calculateRectangle(5, 10);

  // 3. Ваш додатковий функціонал (імена на 'a')
  console.log("\n--- Додатковий функціонал: імена, що закінчуються на 'a' ---");
  for (var i = 0; i < names.length; i++) {
    var lastLetter = names[i].charAt(names[i].length - 1).toLowerCase();
    if (lastLetter === 'a') {
      console.log("Ім'я закінчується на 'a': " + names[i]);
    }
  }
})();