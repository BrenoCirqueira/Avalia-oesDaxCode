function maiorNao (a,b){
    if(a>b){
        return `${a} é maior que ${b}`
    }
    else if (b>a){
        return `${b} é maior que ${a}`
    }
    else{
        return `Ambos são iguais`
    }
}

console.log(maiorNao(2,1))