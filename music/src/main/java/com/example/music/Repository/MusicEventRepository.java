
package com.example.music.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.music.Model.MusicEvent;

@Repository
public interface MusicEventRepository extends JpaRepository<MusicEvent, Long> {

}
