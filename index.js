// JavaScript Evaluation – IF / ELSE Practice

// Topics: variables, data types, operators, comparisons, logical operators


// --------------------------------------------------

// Task 1: Verificación de edad para descuento

// Estás creando un sistema de descuentos.

// - Declara una variable llamada edad.

// - Si la edad es mayor o igual a 60, muestra "Descuento aplicado".

// - De lo contrario, muestra "Sin descuento".


let edad = 50 

if (edad >= 60){
    console.log("descuento aplicado")
}else{
    console.log("sin descuento")
}


// --------------------------------------------------

// Task 2: Número mayor

// Estás comparando dos números.

// - Declara dos variables llamadas num1 y num2.

// - Si num1 es mayor que num2, muestra "num1 es mayor".

// - De lo contrario, muestra "num2 es mayor o igual".

let num1 = 30
let num2 = 40

if(num1 >= num2){
    console.log("num1 es mayor")
}else{
    console.log("num2 es mayor")
}



// --------------------------------------------------

// Task 3: Saldo mínimo

// Estás desarrollando una app bancaria.

// - Declara una variable llamada saldo.

// - Si el saldo es mayor o igual a 50,

// muestra "Transacción aprobada".

// - De lo contrario, muestra "Saldo insuficiente".

let saldo = 50 

if(saldo >= 50){
    console.log("transaccion aprobada")
}else{
    console.log("saldo insuficiente")
}


// --------------------------------------------------

// Task 4: Disponibilidad de producto

// Estás creando un verificador de inventario.

// - Declara una variable llamada stock.

// - Si el stock es mayor que 0,

// muestra "Producto disponible".

// - De lo contrario, muestra "Producto agotado".

let stock = 0

if( stock > 0){
    console.log("producto disponible")
}else{
    console.log("producto agotado")
}


// --------------------------------------------------

// Task 5: Estado de inicio de sesión

// Estás verificando si un usuario puede acceder a una plataforma.

// - Declara dos variables:

// isLoggedIn (boolean)

// hasSubscription (boolean)


// - Si el usuario ha iniciado sesión Y tiene una suscripción,

// muestra "Acceso permitido".

// - De lo contrario, muestra "Acceso denegado".

let isLoggedIn = true
let hasSubscription = false

if(isLoggedIn == true && hasSubscription == true){
    console.log("acceso permitido")
}else{
    console.log(" acceso denegado")
}


// --------------------------------------------------

// Task 6: Weekend Check

// You are building a calendar app.

// - Declare a variable called day.

// - If the day is "Saturday" OR "Sunday",

// display "It's the weekend".

// - Otherwise, display "It's a weekday".

let Day = "monday"

if( Day == "saturday" || Day == "sunday"){
    console.log("it's the weekend")
}else{
    console.log(" it's weekday")
}


// --------------------------------------------------

// Task 7: Password Check

// You are coding a login system.

// - Declare a variable called password.

// - Check if the password is equal to "admin123".

// - If it is correct, display "Login successful".

// - Otherwise, display "Incorrect password".

let password = "admin123"

if( password === "admin123"){
    console.log("login successful")
}else{
    console.log("incorrect password")
}


// --------------------------------------------------

// Task 8: Temperature Alert

// You are developing a weather app.

// - Declare a variable called temperature.

// - If the temperature is greater than 30, display "Hot weather".

// - Otherwise, display "Normal weather".

let temperature = 20

if( temperature > 30){
    console.log("hot weather ")
}else{
    console.log("normal weather")
}


// --------------------------------------------------

// Task 9: Exam Result

// A student has taken an exam.

// - Declare a variable called score.

// - If the score is greater than or equal to 60, display "Passed".

// - Otherwise, display "Failed".

let score =  60

if(score >= 60){
    console.log("passed")
}else{
    console.log("failed")
}
    



// --------------------------------------------------

// Task 10: Username Validation

// You are validating a username.

// - Declare a variable called username.

// - If the username is NOT empty (username !== ""),

// display "Username valid".

// - Otherwise, display "Username cannot be empty".

let username = true

if( username !== false){
    console.log( "username valid")
}else{
    console.log("Username cannot be empty")
}