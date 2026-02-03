async function getTodo() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")
    return await response.json()
}

 function main() {
    const result = getTodo()
    console.log(result) // тут повернеться проміс, хоча ми наче повертали значення з await


}

main()


async function correctMain (){
    const result = await getTodo()
    console.log(result) // тут уже поверне нормальний результат

}


correctMain()
