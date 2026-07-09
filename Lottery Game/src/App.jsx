import { useState } from 'react'
import Lottery from './Lottery'
import "./App.css"
import TicketNum from "./TicketNum";
import Ticket from './Ticket';
import {sum} from "./helper.js";

function App() {

  let winCondition = (ticket) => {
    return ticket.every((num) => num === ticket[0]) ;
  }

  return (
    <>
      <Lottery n={3} winCondition={winCondition} conditionText="Winning Condition: All ticket numbers must be equal!"></Lottery>
    </>
  )
}

export default App
