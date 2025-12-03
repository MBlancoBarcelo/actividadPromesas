const roulete = () => {
    return new Promise((resolve,reject) => {
        const n = Math.random();
        if (n > 1/6){
            resolve("You are still alive")
        } else {
            reject(new Error("You die"))
        }
    })
}


console.log(roulete)