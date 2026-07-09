import TicketNum from "./TicketNum";
import "./Ticket.css";

export default function Ticket({ ticket }) {
    return (
        <div className="ticket-card">
            <p className="ticket-label">Your Ticket</p>
            <div className="ticket-grid">
                {ticket.map((num, idx) => (
                    <TicketNum num={num} key={idx} />
                ))}
            </div>
        </div>
    );
}