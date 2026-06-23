package com.maindorservices.controller;

import com.maindorservices.dto.ContactRequestDto;
import com.maindorservices.model.ContactRequest;
import com.maindorservices.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public ResponseEntity<ContactRequest> submit(@Valid @RequestBody ContactRequestDto dto) {
        ContactRequest saved = contactService.submit(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
