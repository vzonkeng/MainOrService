package com.maindorservices.controller;

import com.maindorservices.dto.TestimonialDto;
import com.maindorservices.model.Testimonial;
import com.maindorservices.repository.TestimonialRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/testimonials")
@RequiredArgsConstructor
public class TestimonialController {

    private final TestimonialRepository repo;

    @GetMapping
    public List<Testimonial> getAll() {
        return repo.findByApprovedTrueOrderByCreatedAtDesc();
    }

    @PostMapping
    public ResponseEntity<Testimonial> create(@Valid @RequestBody TestimonialDto dto) {
        Testimonial t = Testimonial.builder()
                .authorName(dto.getAuthorName())
                .role(dto.getRole())
                .message(dto.getMessage())
                .rating(dto.getRating())
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(t));
    }
}
