const p1 = {
    name: "Shivam",
    lname : "pandey",
    age : 20,
}

const proxyp1 = new Proxy(p1 , {
    get(target, prop){
        if(!(prop in target)){
            return `There is not ${target} in ${prop}`;
        }
         Reflect.get(target , prop)
    }
    ,
    set(target , prop , value){
        if(!(prop in target)) throw new Error(`${prop} does not Exists `)
            
            switch(prop){
                case  'name' :
                case  "lname" :

                    if(typeof value !== 'string')  throw new Error(`${prop} must be string`)
                        break;
                case 'age' :
                    
                    if(typeof value !== 'number')  throw new Error(`${prop} must be number`)
                        if(value  <= 0) throw new Error(`${prop} must be  greater than 0`)

            }
            Reflect.set(target , prop , value);
    },
})

proxyp1.name = 'shiv',
proxyp1.age = 100
console.log(proxyp1);
