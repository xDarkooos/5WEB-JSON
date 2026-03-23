# 5WEB-JSON

Запуск рішень
Відкрити термінал у папці з файлами проєкту і запустити потрібний файл командою: node <назва_файлу>.js <порт>
Приклад: node json_echo.js 3000 або перевірити роботу через curl: curl -X POST http://localhost:3000/<route> -H "Content-Type: application/json" -d "<JSON>"

Виконані вправи:
1. JSON Echo

Файл: json_echo.js
Маршрут: /json-echo
Повертає той самий JSON, який був отриманий у запиті.

2. JSON Object

Файл: json_object.js
Маршрут: /json-object
Обробляє name і age, повертає привітання та ознаку повноліття.

3. JSON Array

Файл: json_array.js
Маршрут: /json-array
Обробляє масив чисел, повертає кількість, суму та середнє значення.

4. JSON Calc

Файл: json_calc.js
Маршрут: /json-calc
Виконує математичну операцію над двома числами.

5. JSON Nested

Файл: json_nested.js
Маршрут: /json-nested
Обробляє вкладений об’єкт user, повертає ім’я, кількість ролей та ознаку адміністратора.
