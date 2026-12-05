
package com.example.music.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.music.DAO.MusicEventDAO;
import com.example.music.Model.MusicEvent;

@Service
public class MusicEventService {

    private final MusicEventDAO dao;

    public MusicEventService(MusicEventDAO dao) {
        this.dao = dao;
    }

    public MusicEvent addEvent(MusicEvent event) {
        return dao.saveEvent(event);
    }

    public List<MusicEvent> getAllEvents() {
        return dao.getAllEvents();
    }

    public Optional<MusicEvent> getEventById(Long id) {
        return dao.getEventById(id);
    }

    public MusicEvent updateEvent(Long id, MusicEvent event) {

        Optional<MusicEvent> existing = dao.getEventById(id);

        if (existing.isEmpty()) {
            throw new RuntimeException("Event not found");
        }

        event.setEventId(id);

        return dao.saveEvent(event);
    }

    public void deleteEvent(Long id) {

        Optional<MusicEvent> existing = dao.getEventById(id);

        if (existing.isEmpty()) {
            throw new RuntimeException("Event not found");
        }

        dao.deleteEvent(id);
    }
}
