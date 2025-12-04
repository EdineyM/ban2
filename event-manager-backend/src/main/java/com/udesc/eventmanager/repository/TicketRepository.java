package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Ticket;
import com.udesc.eventmanager.model.Event;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketRepository extends MongoRepository<Ticket, String> {
    List<Ticket> findByEvent(Event event);
    List<Ticket> findByEventAndActive(Event event, Boolean active);
}
