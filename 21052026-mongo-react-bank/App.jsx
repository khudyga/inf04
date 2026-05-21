import React, { useState, useEffect } from 'react';

import axios from "axios"

//useEffect -> funckja sie wywoluje tylko raz po renderze komponentu

export default function App (){
  const [clients,setClients] = useState([])
  const [name,setName] = useState("")
  const [balance,setBalance] = useState(0)
  const [age,setAge] = useState(0)
  const [message,setMessage] = useState("")

  useEffect(() => {
    axios
    .get('http://localhost:3001/clients') //pokazuje gdzie sie laczyc
    .then(response => setClients(response.data)) //ustawia dane do listy wyslane z backendu       
    .catch((error) => console.log("Błąd pobierania danych", error)) //try catch
  }, [])

  //po tym juz mozemy pracowac na stanach i elementach z bazy jak na zwyklych danych


  const addClient = async () => { 
    const newClient = { //tutaj tworzymy obiekt ktory bedzie konwertowany na jsona na serwer
      name : name,
      balance: balance ? parseFloat(balance) : 0, //jesli jest cos pustego to nic nie zwraca, balans tego uztykownika bedzie sie rownac 0. pierwszy balance sprawdza czy value w ogole istnieje i zwraca true/false
      age: age ? parseInt(age) : 18 //jezeli nie wpisano wiek to automatycznie dodaje sie 18
    }

    try {

      const response = await axios.post('http://localhost:3001/clients', newClient) //pokazuje gdzie ma byc wyslany i co ma byc wyslane, w nayszm przypadku nowy klient. 
      //na podstawie tego, bo to wyslane nowe dane, trzeba uaktualnic tablice bo ona sie renderuje ponownie jedynie po wyrenderowaniu komponentu czyli by sie pojawil nowy klient dopiero po zrestartowaniu

      setClients([...clients, response.data.client]) //id sie nadaje automatycznie
      setMessage(response.data.message)
      //te dwie wartosci zostaly wczesniej przeslane z serwera na frontend w funkcji

      setName("");
      setBalance("");
      setAge('')
      setTimeout(()=>{
        setMessage('',3000)
      }) //zeby ta wiadomosc sie normalnie mogla wyswietlic musi byc usunieta dopiero po czasie


    } catch (err){ //try catch
      console.error('Błąd dodawania klienta: ',  err)
    }
  }

  return (
    <div>
      <h1>Lista klientów</h1>
      <ul>
        {clients.map((client) => (
          <li key={client.id}>
            {client.name}, {client.balance}, {client.age} lat.
          </li>
        ))}
      </ul>
      <h2>Dodaj klienta</h2>
      <form>
        <input
          type="text"
          placeholder="Imie"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Saldo"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />
        <input
          type="text"
          placeholder="Wiek"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button onClick={addClient}>Dodaj</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );

}