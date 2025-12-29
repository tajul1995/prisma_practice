import app from "./app"
import { prisma } from "./lib/prisma"
const port=process.env.PORT

async function main (){
    try {
        await prisma.$connect()
        console.log('connection to the database successfully')
        app.listen(port,()=>{
            console.log(`database is running on port${port}`)
        })
    } catch (error:any) {
        console.log('error occured' ,error.message)
        await prisma.$disconnect()
        process.exit(1)
    }

}
main()