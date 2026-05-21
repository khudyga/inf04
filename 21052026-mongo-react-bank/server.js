import express from "express";
import cors from "cors"; //robi 
import {MongoClient} from "mongodb";

const app = express(); 
const port = 3001
const url = "mongodb://127.0.0.1:27017"

const client = new MongoClient(url)

app.use(express.json())
app.use(cors())

async function connectDb(){
    await client.connect() // nie wykonujemy dopoki nie ma polaczenia
    //jesli sie polaczy
    console.log("Połączono z bazą MongoDb")
}
connectDb()

app.get('/clients', async (req,res) => { //to sluzy do pobierania
    const db = client.db("bank_account") //łączy z bazą, jeśli nie ma to tworzy
    //nie ma tabel tylko sa kolekcje
    const collection = db.collection("clients")
    const clients = await collection.find().toArray() //find zwaraca wskaznik a dzieki toarray zwraca tablice 
    res.json(clients) //odpowiedz z serwera, parsujemy na jsona i wysylamy do frontendu. czyli pobieramy klientow z bazy zeby ich np wyswietlic
})

app.post('/clients', async (req,res) => { //sluzy do modyfikowania, dodawania
    const db = client.db("bank_account")
    const collection = db.collection("clients") //dzieki konwersji expressa to json przejdzie sam na js
    const newClient = req.body //z tego jest json info o obiekcie
    await collection.insertOne(newClient)
    res.json({message:"Klient dodany pomyślnie", client: newClient})
})

app.listen(port, () => {
    console.log(`Serwer działa na http://localhost:${port}`)
})

