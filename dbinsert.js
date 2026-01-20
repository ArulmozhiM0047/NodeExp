const{MongoClient}=require("mongodb")
const path="mongodb://127.0.0.1:27017/"
const dbname="employee"
const colname="sdetails"
try{
    const client=new MongoClient(path)
    client.connect() //connection mongodb and node
    console.log("connection success")
    const inp=[{sno:8,sname:'sharmi',mark:89,result:"pass"},{sno:9,sname:'banu',mark:89,
        result:"pass"},{sno:10,sname:'malini',mark:59,result:"fail"}]
    const dbset=client.db(dbname).collection(colname).insertMany(inp)
    dbset.then((result)=>{
    console.log("successfully inserted",result)
    })

}
catch{
    console.log("error!!!!!!")
}