function multiplicar(a, b) {
    let number = 0
    if (a <= 0) {
        console.log("pfv ponha um numero maior que 0")
    }
    else {
        for (let i = 1; i <= b; i++) {
            number = number + a 
        }
        console.log(number)
    }
}
multiplicar(10, 10)