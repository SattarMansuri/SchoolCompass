import mysql from "mysql2/promise"

export const db = mysql.createPool({
    host: process.env.NEXT_PUBLIC_MYSQL_HOST,
    user: process.env.NEXT_PUBLIC_MYSQL_USER,
    password: process.env.NEXT_PUBLIC_MYSQL_PASSWORD,
    database: process.env.NEXT_PUBLIC_MYSQL_DATABASE
})
 
try {
    const connection = await db.getConnection()
    console.log('Database connected scuccessfully')
    connection.release()
} catch (error) {
    console.log(error)
    process.exit(1)
}