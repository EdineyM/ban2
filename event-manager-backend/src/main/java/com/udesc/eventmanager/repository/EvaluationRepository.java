package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Evaluation;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EvaluationRepository extends MongoRepository<Evaluation, String> {
    List<Evaluation> findByEvent(Event event);
    Optional<Evaluation> findByEventAndParticipant(Event event, User participant);
    Long countByEvent(Event event);
}
