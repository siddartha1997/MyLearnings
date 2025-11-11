
useEffect(()=> {
    const getData1 = async() => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
            const response1 = await fetch('https://jsonplaceholder.typicode.com/posts/1')
            const json = await response.json()
            throw new Error("error gfgd")
            console.log(json)
        } catch (error) {
            console.log(error)
        }
        finally { 
            console.log("finally")
        }
    }
    getData1()

}, [])

