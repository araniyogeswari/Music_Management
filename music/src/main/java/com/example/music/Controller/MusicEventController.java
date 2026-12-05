
package com.example.music.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.music.Model.MusicEvent;
import com.example.music.Service.MusicEventService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/music-events")
public class MusicEventController {

    private final MusicEventService service;

    public MusicEventController(MusicEventService service) {
        this.service = service;
    }

    @PostMapping
    public MusicEvent addEvent(@RequestBody MusicEvent event) {
        return service.addEvent(event);
    }

    @GetMapping
    public List<MusicEvent> getAllEvents() {
        return service.getAllEvents();
    }

    @GetMapping("/{id}")
    public ResponseEntity<MusicEvent> getEventById(@PathVariable Long id) {

        Optional<MusicEvent> event = service.getEventById(id);

        if (event.isPresent()) {
            return ResponseEntity.ok(event.get());
        }

        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public MusicEvent updateEvent(
            @PathVariable Long id,
            @RequestBody MusicEvent event) {

        return service.updateEvent(id, event);
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id) {

        service.deleteEvent(id);

        return "Music event deleted successfully";
    }
}
