
package com.example.music.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.music.Model.MusicEvent;
import com.example.music.Repository.MusicEventRepository;

@Component
public class MusicEventDAO {

    private final MusicEventRepository repository;

    public MusicEventDAO(MusicEventRepository repository) {
        this.repository = repository;
    }

    public MusicEvent saveEvent(MusicEvent event) {
        return repository.save(event);
    }

    public List<MusicEvent> getAllEvents() {
        return repository.findAll();
    }

    public Optional<MusicEvent> getEventById(Long id) {
        return repository.findById(id);
    }

    public void deleteEvent(Long id) {
        repository.deleteById(id);
    }
}
