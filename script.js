let questions = [ "Хорошая погода?", "У вас есть питомец?", "Вы любите программировать?", "Вы занимаетесь спортом?"];

let scores = [2, 3, 1, 2];

let totalScore = 0;

for (let i = 0; i < questions.length; i++) {
  let answer = prompt(questions[i] + " (Да/Нет)");

  if (answer.toLowerCase() === "да") {
    totalScore += scores[i];
  }
}

alert("Ваш результат: " + totalScore + " баллов");



let allowedChars = "ЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮабвгдеёжзийклмнопрстуфхцчшщъыьэюяabcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ .";

let fullName = prompt("Введите ваше ФИО:");
let isValid = true;

for (let i = 0; i < fullName.length; i++) {
  if (!allowedChars.includes(fullName[i])) {
    isValid = false;
    break;
  }
}

if (isValid) {
  alert("ФИО введено корректно.");
} else {
  alert("Ошибка: ФИО содержит недопустимые символы.");
}