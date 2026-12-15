let num = +prompt("Введите число от 1 до 10");

if (num >= 1 && num <= 10) {

    let mode = +prompt("1 - Обычная\n2 - Обратная\n3 - Чётная\n4 - Полная");

    switch (mode) {

        case 1:
            for (let i = 1; i <= 10; i++) {
                console.log(num + " * " + i + " = " + num * i);
            }
            break;

        case 2:
            let i = 10;
            while (i >= 1) {
                console.log(num + " * " + i + " = " + num * i);
                i--;
            }
            break;

        case 3:
            for (let i = 1; i <= 10; i++) {
                if (i % 2 == 0) {
                    console.log(num + " * " + i + " = " + num * i);
                }
            }
            break;

        case 4:
            for (let i = 1; i <= num; i++) {
                for (let j = 1; j <= num; j++) {
                    console.log(i + " * " + j + " = " + i * j);
                }
            }
            break;

        default:
            alert("Ошибка");
    }

} else {
    alert("Неправильное число");
}