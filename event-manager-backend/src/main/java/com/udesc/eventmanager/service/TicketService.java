package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Ticket;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TicketService {
    
    private final TicketRepository ticketRepository;
    
    public List<Ticket> findAll() {
        return ticketRepository.findAll();
    }
    
    public Optional<Ticket> findById(String id) {
        return ticketRepository.findById(id);
    }
    
    public List<Ticket> findByEvent(Event event) {
        return ticketRepository.findByEvent(event);
    }
    
    public Ticket save(Ticket ticket) {
        return ticketRepository.save(ticket);
    }
    
    public void deleteById(String id) {
        ticketRepository.deleteById(id);
    }
}
