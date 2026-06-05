// 1
let age = +prompt("вік:")
if (age >= 0 && age <= 12)
    alert("дитина")
else if (age <= 18)
    alert("підліток")
else if (age <= 60)
    alert("дорослий")
else
    alert("пенсія")

// 2
let key = +prompt("Число від 0 до 9:")
switch (key)
{
    case 1:
        alert("!"); break
    case 2:
        alert("@"); break
    case 3:
        alert("#"); break
    case 4:
        alert("$"); break
    case 5:
        alert("%"); break
    case 6:
        alert("^"); break
    case 7:
        alert("&"); break
    case 8:
        alert("*"); break
    case 9:
        alert("("); break
    case 0:
        alert(")"); break
    default:
        alert("Некоректно")
}

// 3
let num3 = prompt("тризначне число:")
if (num3[0] === num3[1] || num3[1] === num3[2] || num3[0] === num3[2])
    alert("однакові цифри")
else
    alert("немає однакових цифр")


// 4
let year = +prompt("рік:")
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0))
    alert("високосний")
else
    alert("не високосний")


// 5
let num5 = prompt("п'ятизначне число:")
alert(num5 === num5.split("").reverse().join("") ? "паліндром" : "не паліндром")

// 6
const usd = +prompt("Скільки USD:")
const currency = prompt("У яку валюту (EUR, UAN, AZN):")
switch (currency)
{
    case "EUR":
        alert(usd * 0.92); break
    case "UAN":
        alert(usd * 40); break
    case "AZN":
        alert(usd * 1.7); break
    default:
        alert("невідома валюта")
}

// 7
let sum = +prompt("сума покупки:")
if (sum >= 200 && sum < 300)
    sum *= 0.97
else if (sum >= 300 && sum < 500)
    sum *= 0.95
else if (sum >= 500)
    sum *= 0.93
alert("сплата: " + sum)

// 8
let circle = +prompt("довжина кола:")
let square = +prompt("периметр квадрата:")
let d = circle / Math.PI
let side = square / 4
alert(d <= side ? "коло поміститься" : "не коло поміститься")

// 9
let score = 0
let q1 = prompt("столиця України: 1) Київ 2) Львів 3) Харків")
if (q1 === "1")
    score += 2
let q2 = prompt("2+2=? 1) 3 2) 4 3) 5")
if (q2 === "2")
    score += 2
let q3 = prompt("мова JS: 1) Python 2) JavaScript 3) C++")
if (q3 === "2")
    score += 2
alert("тестовий бали: " + score)

// 10
let day = +prompt("день:")
let month = +prompt("місяць:")
let year2 = +prompt("рік:")
day = day + 1
if (day > 30)
{
    day = 1
    month++

    if (month > 12)
    {
        month = 1
        year2++
    }
}
alert("Наступна дата: " + day + "." + month + "." + year2)