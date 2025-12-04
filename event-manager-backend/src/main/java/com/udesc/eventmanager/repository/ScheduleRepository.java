package com.udesc.eventmanager.repository;

import com.udesc.eventmanager.model.Schedule;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScheduleRepository extends MongoRepository<Schedule, String> {
    List<Schedule> findByEvent(Event event);
    List<Schedule> findBySpeaker(User speaker);
    List<Schedule> findByEventOrderByStartTimeAsc(Event event);
}
