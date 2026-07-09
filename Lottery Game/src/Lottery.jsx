import { useState } from "react";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";
import "./Lottery.css";

export default function Lottery({ n = 3, winCondition, conditionText = "Win condition: Check your ticket!" }) {
    let [ticket, setTicket] = useState(genTicket(n));
    let isWinning = winCondition(ticket);

    let buyTicket = () => {
        setTicket(genTicket(n));
    };

    return (
        <div className="lottery-card">
            <p className="lottery-badge">Lucky Draw</p>
            <h1 className="lottery-title">Lottery Game</h1>
            <p className="lottery-subtitle">Generate a fresh ticket and try your luck.</p>
            <p className="lottery-rule">{conditionText}</p>
            <Ticket ticket={ticket} />
            <button className="lottery-button" onClick={buyTicket}>Buy New Ticket</button>
            <h3 className={`lottery-message ${isWinning ? "win" : ""}`}>{isWinning ? "Congratulations, you won!" : "Good luck!"}</h3>
        </div>
    );
}